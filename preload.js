'use strict'

const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('scApi', {
  search: (q, offset) => ipcRenderer.invoke('sc:search', { q, offset }),
  resolve: (url) => ipcRenderer.invoke('sc:resolve', url),
  userGet: (options) => ipcRenderer.invoke('sc:user:get', options),
  userTracks: (options) => ipcRenderer.invoke('sc:user:tracks', options),
  userPlaylists: (options) => ipcRenderer.invoke('sc:user:playlists', options),
  playlist: (options) => ipcRenderer.invoke('sc:playlist', options),
  accountPlaylists: (options) => ipcRenderer.invoke('sc:account:playlists', options),
  userFollow: (options) => ipcRenderer.invoke('sc:user:follow', options),
  userProfile: (options) => ipcRenderer.invoke('sc:user:profile', options),
  userList: (options) => ipcRenderer.invoke('sc:user:list', options),
  userRepost: (options) => ipcRenderer.invoke('sc:user:repost', options),
  stream: (id, options) => ipcRenderer.invoke('sc:stream', id, options),
  lyricsGet: (options) => ipcRenderer.invoke('lyrics:get', options),
  clientId: () => ipcRenderer.invoke('sc:client-id'),
  refreshClientId: () => ipcRenderer.invoke('soundcloud:refresh'),

  accountGet: () => ipcRenderer.invoke('sc:account:get'),
  accountResolve: (input) => ipcRenderer.invoke('sc:account:resolve', input),
  accountSet: (account) => ipcRenderer.invoke('sc:account:set', account),
  accountClear: () => ipcRenderer.invoke('sc:account:clear'),
  accountLogin: () => ipcRenderer.invoke('sc:account:login'),
  accountLogout: () => ipcRenderer.invoke('sc:account:logout'),
  accountLikes: (options) => ipcRenderer.invoke('sc:account:likes', options),
  likeStatus: (trackId) => ipcRenderer.invoke('sc:like:status', trackId),
  likeSet: (options) => ipcRenderer.invoke('sc:like:set', options),
  commentsGet: (options) => ipcRenderer.invoke('sc:comments:get', options),
  commentsPost: (options) => ipcRenderer.invoke('sc:comments:post', options),
  playlistLikeStatus: (options) => ipcRenderer.invoke('sc:playlist:like-status', options),
  playlistLikeSet: (options) => ipcRenderer.invoke('sc:playlist:like-set', options),
  wave: (options) => ipcRenderer.invoke('sc:wave', options),

  rpcUpdate: (payload) => ipcRenderer.invoke('rpc:update', payload),
  rpcClear: () => ipcRenderer.invoke('rpc:clear'),
  rpcStatus: () => ipcRenderer.invoke('rpc:status'),
  rpcReconnect: () => ipcRenderer.invoke('rpc:reconnect'),
  onRpcState: (cb) => ipcRenderer.on('rpc:state', (_event, state) => cb(state)),

  onMediaKey: (cb) => {
    const listener = (_event, action) => cb(action)
    ipcRenderer.on('media:key', listener)
    return () => ipcRenderer.removeListener('media:key', listener)
  },

  settingsGet: () => ipcRenderer.invoke('settings:get'),
  settingsSet: (payload) => ipcRenderer.invoke('settings:set', payload),
  settingsReset: () => ipcRenderer.invoke('settings:reset'),
  youtubeBridge: () => ipcRenderer.invoke('yt:bridge'),
  youtubeSearch: (q) => ipcRenderer.invoke('yt:search', q),

  openConfigFolder: () => ipcRenderer.invoke('config:open'),
  onOpenSettings: (cb) => ipcRenderer.on('app:open-settings', (_event, section) => cb(section)),

  windowAction: (action) => ipcRenderer.invoke('win:action', action),
  onWindowState: (cb) => ipcRenderer.on('win:state', (_event, state) => cb(state)),
  openExternal: (url) => ipcRenderer.invoke('app:open-external', url),
  checkUpdates: (options) => ipcRenderer.invoke('app:check-updates', options),
})
