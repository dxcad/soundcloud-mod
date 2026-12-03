'use strict'

/**
 * Минимальный клиент Discord Rich Presence (IPC, локальный named pipe).
 * Без внешних зависимостей. Умеет переподключаться, если Discord
 * перезапустили или он был закрыт на момент старта приложения.
 */

const net = require('node:net')

const OP_HANDSHAKE = 0
const OP_FRAME = 1
const OP_CLOSE = 2
const OP_PING = 3
const OP_PONG = 4

const RATE_LIMIT_MS = 4000
const RETRY_MS = 15000

class DiscordRPC {
  constructor({ clientId, onState = () => {} } = {}) {
    this.clientId = String(clientId || '')
    this.onState = onState
    this.sock = null
    this.buffer = Buffer.alloc(0)
    this.connected = false
    this.nonce = 0
    this.activity = null
    this.lastSent = 0
    this.flushTimer = null
    this.retryTimer = null
    this.stopped = true
    this.pipeIndex = 0
  }

  start() {
    if (!this.clientId) {
      this.onState({ connected: false, reason: 'no-app-id' })
      return
    }
    this.stopped = false
    this.connect(0)
  }

  stop() {
    this.stopped = true
    clearTimeout(this.retryTimer)
    clearTimeout(this.flushTimer)
    this.retryTimer = null
    this.flushTimer = null
    this.destroySocket()
    this.onState({ connected: false })
  }

  destroySocket() {
    this.connected = false
    if (this.sock) {
      try {
        this.sock.removeAllListeners()
        this.sock.destroy()
      } catch {}
      this.sock = null
    }
    this.buffer = Buffer.alloc(0)
  }

  connect(index) {
    if (this.stopped || !this.clientId) return

    const pipe = `\\\\.\\pipe\\discord-ipc-${index}`
    const sock = net.createConnection(pipe)
    let settled = false

    sock.on('error', () => {
      if (settled) return
      settled = true
      try { sock.destroy() } catch {}
      if (index < 9) this.connect(index + 1)
      else this.scheduleRetry()
    })

    sock.on('connect', () => {
      if (settled) return
      settled = true
      this.sock = sock
      this.pipeIndex = index
      this.buffer = Buffer.alloc(0)
      sock.on('data', (chunk) => this.onData(chunk))
      sock.on('close', () => this.onClose())
      sock.on('end', () => this.onClose())
      this.send(OP_HANDSHAKE, { v: 1, client_id: this.clientId })
    })
  }

  scheduleRetry() {
    if (this.stopped) return
    clearTimeout(this.retryTimer)
    this.retryTimer = setTimeout(() => this.connect(0), RETRY_MS)
  }

  onClose() {
    if (this.stopped) return
    this.connected = false
    this.destroySocket()
    this.onState({ connected: false })
    this.scheduleRetry()
  }

  onData(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk])
    while (this.buffer.length >= 8) {
      const op = this.buffer.readInt32LE(0)
      const len = this.buffer.readInt32LE(4)
      if (len < 0 || len > 1024 * 1024) {
        this.destroySocket()
        return
      }
      if (this.buffer.length < 8 + len) return
      const raw = this.buffer.subarray(8, 8 + len).toString('utf8')
      this.buffer = this.buffer.subarray(8 + len)
      let payload = null
      try {
        payload = JSON.parse(raw)
      } catch {}
      this.handleFrame(op, payload)
    }
  }

  handleFrame(op, payload) {
    if (op === OP_PING) {
      this.send(OP_PONG, payload)
      return
    }
    if (op === OP_CLOSE) {
      this.onClose()
      return
    }
    if (!payload) return

    if (payload.cmd === 'DISPATCH' && payload.evt === 'READY') {
      this.connected = true
      this.onState({
        connected: true,
        user: payload.data && payload.data.user && payload.data.user.username,
      })
      this.flush(true)
      return
    }

    if (payload.cmd === 'SET_ACTIVITY') {
      if (payload.evt === 'ERROR') {
        const msg = (payload.data && payload.data.message) || 'Discord отклонил активность'
        // Соединение живое — сообщаем об ошибке, но не считаем RPC отключённым.
        this.onState({ connected: this.connected, error: msg })
        // Если Discord не принял assets (например, картинки нет в приложении),
        // повторяем без assets, чтобы активность всё равно отображалась.
        if (this.activity && this.activity.assets) {
          const activity = { ...this.activity }
          delete activity.assets
          this.activity = activity
          this.lastSent = 0
          this.flush(true)
        }
      }
      return
    }

    // Ошибка хендшейка: { code, message }
    if (typeof payload.code === 'number' && payload.message) {
      this.connected = false
      const invalidId = payload.code === 4000
      this.onState({
        connected: false,
        error: invalidId ? 'Неверный Discord Application ID' : String(payload.message),
      })
      // с неверным Application ID переподключаться бессмысленно
      if (invalidId) {
        this.stopped = true
        this.destroySocket()
      }
      return
    }

    if (payload.evt === 'ERROR') {
      this.onState({
        connected: false,
        error: (payload.data && payload.data.message) || 'Discord отклонил запрос',
      })
    }
  }

  send(op, payload) {
    if (!this.sock) return
    let body
    try {
      body = Buffer.from(JSON.stringify(payload), 'utf8')
    } catch {
      return
    }
    const header = Buffer.alloc(8)
    header.writeInt32LE(op, 0)
    header.writeInt32LE(body.length, 4)
    try {
      this.sock.write(Buffer.concat([header, body]))
    } catch {}
  }

  setActivity(activity) {
    this.activity = activity
    this.flush()
  }

  clearActivity() {
    this.activity = null
    clearTimeout(this.flushTimer)
    if (this.connected) {
      this.lastSent = Date.now()
      this.send(OP_FRAME, {
        cmd: 'SET_ACTIVITY',
        args: { pid: process.pid, activity: null },
        nonce: String(++this.nonce),
      })
    }
  }

  flush(force = false) {
    if (!this.connected) return
    const now = Date.now()
    const wait = RATE_LIMIT_MS - (now - this.lastSent)
    if (!force && wait > 0) {
      clearTimeout(this.flushTimer)
      this.flushTimer = setTimeout(() => this.flush(true), wait)
      return
    }
    clearTimeout(this.flushTimer)
    this.lastSent = now
    this.send(OP_FRAME, {
      cmd: 'SET_ACTIVITY',
      args: { pid: process.pid, activity: this.activity },
      nonce: String(++this.nonce),
    })
  }
}

module.exports = { DiscordRPC }
