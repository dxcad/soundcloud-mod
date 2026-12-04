'use strict'

/**
 * Минимальный клиент Discord Rich Presence (IPC, локальный named pipe).
 * Без внешних зависимостей.
 *
 * - сам подключается при старте;
 * - если Discord не запущен или был перезапущен, watchdog пробует снова
 *   каждые 15 секунд;
 * - умеет ставить, обновлять и очищать активность;
 * - при выходе из приложения отправляет clearActivity.
 */

const net = require('node:net')

const OP_HANDSHAKE = 0
const OP_FRAME = 1
const OP_CLOSE = 2
const OP_PING = 3
const OP_PONG = 4

const RATE_LIMIT_MS = 4000
const RECONNECT_MS = 15000
const HANDSHAKE_TIMEOUT_MS = 10000

class DiscordRPC {
  constructor({ clientId, onState = () => {} } = {}) {
    this.clientId = String(clientId || '')
    this.onState = onState
    this.sock = null
    this.buffer = Buffer.alloc(0)
    this.connected = false
    this.connecting = false
    this.nonce = 0
    this.activity = null
    this.lastSent = 0
    this.flushTimer = null
    this.watchdogTimer = null
    this.handshakeTimer = null
    this.stopped = true
    this.pipeIndex = 0
  }

  start() {
    if (!this.clientId) {
      this.onState({ connected: false, reason: 'no-app-id' })
      return
    }
    this.stopped = false
    this.startWatchdog()
    this.connect(0)
  }

  startWatchdog() {
    if (this.watchdogTimer) return
    this.watchdogTimer = setInterval(() => {
      if (this.stopped || this.connected || this.connecting) return
      try {
        this.connect(0)
      } catch (err) {
        this.onState({
          connected: false,
          error: (err && err.message) || 'reconnect failed',
        })
      }
    }, RECONNECT_MS)
    if (this.watchdogTimer.unref) this.watchdogTimer.unref()
  }

  stop() {
    this.stopped = true
    clearInterval(this.watchdogTimer)
    this.watchdogTimer = null
    clearTimeout(this.flushTimer)
    this.flushTimer = null
    clearTimeout(this.handshakeTimer)
    this.handshakeTimer = null
    this.destroySocket()
    this.onState({ connected: false })
  }

  /**
   * Отправляет пустую активность и аккуратно закрывает соединение.
   * callback вызывается в любом случае (после flush или по таймауту).
   */
  clearAndStop(callback) {
    this.stopped = true
    clearInterval(this.watchdogTimer)
    this.watchdogTimer = null
    clearTimeout(this.flushTimer)
    this.flushTimer = null
    clearTimeout(this.handshakeTimer)
    this.handshakeTimer = null

    const done = () => {
      this.connected = false
      this.connecting = false
      this.sock = null
      this.buffer = Buffer.alloc(0)
      this.onState({ connected: false })
      if (typeof callback === 'function') callback()
    }

    if (!this.sock || !this.connected) {
      this.destroySocket()
      done()
      return
    }

    const sock = this.sock
    this.sock = null
    this.connected = false
    this.connecting = false

    this.sendFrame(sock, OP_FRAME, {
      cmd: 'SET_ACTIVITY',
      args: { pid: process.pid, activity: null },
      nonce: String(++this.nonce),
    })

    let finished = false
    let timer = null
    const finish = () => {
      if (finished) return
      finished = true
      clearTimeout(timer)
      try {
        sock.destroy()
      } catch {}
      done()
    }
    timer = setTimeout(finish, 300)
    try {
      sock.end(finish)
    } catch {
      finish()
    }
  }

  destroySocket() {
    this.connected = false
    this.connecting = false
    clearTimeout(this.handshakeTimer)
    this.handshakeTimer = null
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
    if (this.stopped || !this.clientId || this.connected || this.connecting) return
    this.connecting = true
    clearTimeout(this.handshakeTimer)
    this.handshakeTimer = null

    const pipe = `\\\\.\\pipe\\discord-ipc-${index}`
    let sock
    try {
      sock = net.createConnection(pipe)
    } catch {
      this.connecting = false
      this.tryNextPipe(index)
      return
    }

    let settled = false
    const fail = () => {
      if (settled) return
      settled = true
      this.connecting = false
      clearTimeout(this.handshakeTimer)
      this.handshakeTimer = null
      try {
        sock.destroy()
      } catch {}
      this.tryNextPipe(index)
    }

    sock.on('error', fail)
    sock.on('connect', () => {
      if (settled) return
      settled = true
      this.sock = sock
      this.pipeIndex = index
      this.buffer = Buffer.alloc(0)
      sock.on('data', (chunk) => this.onData(chunk))
      sock.on('close', () => this.onClose())
      sock.on('end', () => this.onClose())

      this.handshakeTimer = setTimeout(() => {
        if (this.connected || this.stopped) return
        this.onState({ connected: false, error: 'Discord не ответил на подключение' })
        this.destroySocket()
      }, HANDSHAKE_TIMEOUT_MS)

      this.send(OP_HANDSHAKE, { v: 1, client_id: this.clientId })
    })
  }

  tryNextPipe(index) {
    if (this.stopped) return
    if (index < 9) this.connect(index + 1)
    // Если все pipe заняты/недоступны, ждём watchdog (каждые 15 секунд).
  }

  onClose() {
    if (this.stopped) return
    this.destroySocket()
    this.onState({ connected: false })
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
      clearTimeout(this.handshakeTimer)
      this.handshakeTimer = null
      this.connected = true
      this.connecting = false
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
        // Если Discord не принял assets (например, картинка недоступна),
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
      this.connecting = false
      const invalidId = payload.code === 4000
      this.onState({
        connected: false,
        error: invalidId ? 'Неверный Discord Application ID' : String(payload.message),
      })
      if (invalidId) {
        // С неверным Application ID переподключаться бессмысленно.
        this.stopped = true
        clearInterval(this.watchdogTimer)
        this.watchdogTimer = null
        this.destroySocket()
      } else {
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

  sendFrame(sock, op, payload) {
    if (!sock) return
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
      sock.write(Buffer.concat([header, body]))
    } catch {}
  }

  send(op, payload) {
    this.sendFrame(this.sock, op, payload)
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
