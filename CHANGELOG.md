# Changelog

## 1.6.10 — 7 декабря 2026

### Русский

#### Клипы

- Отключены субтитры YouTube: трек субтитров сбрасывается при загрузке, смене состояния плеера и каждые 500 мс, а `cc_load_policy=0` не даёт включить их автоматически.
- Поверх видео остаётся только караоке-строка приложения, без автосубтитров и автоперевода.

#### Документация

- В README возвращён чёрный логотип.
- Скриншоты обновлены под тёмную космическую тему с синим акцентом; на них только публичные профили и плейлисты, без данных аккаунта.

### English

#### Clips

- YouTube captions are disabled: the caption track is cleared on load, on player state changes and every 500 ms, while `cc_load_policy=0` prevents them from turning on automatically.
- Only the app’s karaoke line remains over the video, without auto-captions or auto-translation.

#### Documentation

- Restored the black logo in the README.
- Updated screenshots for the dark space theme with a blue accent; they show only public profiles and playlists, with no account data.

**Windows:** `SoundCloud Mod-Setup-1.6.10.exe` · `SoundCloud Mod-Portable-1.6.10.exe`

## 1.6.9 — 7 декабря 2026

### Русский

#### Комментарии к треку

- Новая кнопка с иконкой комментария и счётчиком рядом с «Клип» и «Текст».
- Панель открывается справа, не перекрывает плеер и оформлена в стиле Telegram-бабблов.
- Комментарии загружаются через SoundCloud API постранично и кэшируются.
- Аватары 36×36 и имена пользователей ведут в профиль автора.
- Таймкоды `0:45`, `01:24`, `1:05:10` подсвечиваются и перематывают трек; если он был на паузе, воспроизведение продолжается.
- Сортировка «Сначала новые» и «По таймкоду (от начала песни к концу)».
- Поле ввода закреплено снизу, Enter отправляет комментарий, Shift+Enter добавляет строку.
- Переключатель «Прикрепить таймкод» включён по умолчанию и показывает текущую позицию.
- Отправка через SoundCloud API с OAuth-токеном и `client_id`; комментарий сразу появляется в ленте.
- Для гостей показывается подсказка «Войдите в аккаунт, чтобы оставлять комментарии».

#### Документация и сборка

- README полностью переработан: hero-блок, бейджи, якорная навигация, сетка скриншотов 2×2, группы возможностей, сравнение с веб-версией, установка и сборка.
- Добавлены `assets/logo.png` и `assets/screenshots/*`.
- Добавлен `npm run build` — короткий алиас для сборки установщика и portable-версии.

### English

#### Track comments

- A new comment button with a counter sits next to “Clip” and “Lyrics”.
- The panel opens on the right, never covers the player and uses Telegram-style bubbles.
- Comments are loaded from the SoundCloud API page by page and cached.
- 36×36 avatars and usernames open the author’s profile.
- Timestamps such as `0:45`, `01:24` and `1:05:10` are highlighted and seek the track; playback resumes if it was paused.
- Sorting: “Newest first” and “By timestamp (start to end)”.
- The composer is pinned to the bottom; Enter sends, Shift+Enter adds a line.
- The “Attach timestamp” chip is enabled by default and shows the live position.
- Posting uses the SoundCloud API with an OAuth token and `client_id`; the comment appears in the feed immediately.
- Guests see a “Sign in to leave comments” hint.

#### Documentation and build

- Fully redesigned README: hero block, badges, anchor navigation, 2×2 screenshot grid, feature groups, web-version comparison, installation and build steps.
- Added `assets/logo.png` and `assets/screenshots/*`.
- Added `npm run build` as a short alias for building the installer and portable version.

**Windows:** `SoundCloud Mod-Setup-1.6.9.exe` · `SoundCloud Mod-Portable-1.6.9.exe`

## 1.6.7 — 6 декабря 2026

### Русский

#### Видеоклипы

- Кнопка «Клип» рядом с «Текст» открывает экран видеоклипа для текущего трека.
- Клип ищется на YouTube по исполнителю и названию; для YouTube-треков используется их собственный `videoId` без повторного поиска.
- Найденное видео кэшируется по треку, поэтому повторное открытие происходит мгновенно.
- Если видео запрещено встраивать (ошибки 101/150), приложение автоматически пробует следующие результаты поиска.
- Видео воспроизводится без звука и синхронизируется с основным плеером: play/pause, перемотка и позиция.
- Размытая обложка на фоне, кнопка полноэкранного режима и текущая строка караоке поверх видео.
- При закрытии экрана или сворачивании окна iframe полностью удаляется из DOM и не расходует ресурсы.

### English

#### Music videos

- A “Clip” button next to “Lyrics” opens the video screen for the current track.
- The video is searched on YouTube by artist and title; YouTube tracks reuse their own `videoId` without another search.
- The found video is cached per track, so reopening it is instant.
- If embedding is blocked (errors 101/150), the app automatically tries the next search results.
- The video is muted and stays in sync with the main player: play/pause, seeking and position.
- Blurred artwork backdrop, a fullscreen button and the current karaoke line over the video.
- Closing the screen or minimizing the window removes the iframe from the DOM completely, so it uses no resources.

**Windows:** `SoundCloud Mod-Setup-1.6.7.exe` · `SoundCloud Mod-Portable-1.6.7.exe`

## 1.6.6 — 6 декабря 2026

### Русский

#### Эквалайзер

- 10-полосный эквалайзер: 32, 64, 125, 250, 500 Гц, 1, 2, 4, 8 и 16 кГц, диапазон ±12 дБ.
- Кнопка со слайдерами рядом с громкостью открывает компактную панель с включением, ползунками и сбросом.
- Пресеты «Обычный», «Bass Boost», «Phonk / Hardstyle», «Вокал / Подкаст» и «Ночной режим».
- Включение, выбранный пресет и положение ползунков сохраняются между запусками.
- Эквалайзер встроен в существующий Web Audio-граф один раз на страницу и не создаёт повторный `MediaElementSource`.
- Для YouTube, потоков без CORS и недоступного Web Audio эквалайзер автоматически уходит в обход, не прерывая воспроизведение.

#### Системные медиафункции

- Windows Media Session показывает название трека, исполнителя, альбом `SoundCloud Mod` и обложку в системном оверлее.
- Кнопки play/pause, предыдущий/следующий трек и перемотка работают из оверлея и с клавиатуры.
- Глобальные клавиши `MediaPlayPause`, `MediaNextTrack` и `MediaPreviousTrack` зарегистрированы в Electron и освобождаются при выходе.
- Состояние и позиция воспроизведения синхронизируются с системой, включая SoundCloud и YouTube.

### English

#### Equalizer

- 10-band equalizer: 32, 64, 125, 250, 500 Hz, 1, 2, 4, 8 and 16 kHz with a ±12 dB range.
- A sliders button next to the volume control opens a compact panel with an on/off switch, sliders and reset.
- Presets: Flat, Bass Boost, Phonk / Hardstyle, Vocal / Podcast and Night.
- Enabled state, selected preset and slider positions persist across launches.
- The equalizer is inserted into the existing Web Audio graph once per page and never creates a second `MediaElementSource`.
- YouTube, non-CORS streams and unavailable Web Audio fall back to bypass without interrupting playback.

#### System media integration

- Windows Media Session shows the track title, artist, `SoundCloud Mod` album and artwork in the system overlay.
- Play/pause, previous/next track and seeking work from the overlay and the keyboard.
- Global `MediaPlayPause`, `MediaNextTrack` and `MediaPreviousTrack` shortcuts are registered in Electron and released on quit.
- Playback state and position stay in sync with the system for both SoundCloud and YouTube.

**Windows:** `SoundCloud Mod-Setup-1.6.6.exe` · `SoundCloud Mod-Portable-1.6.6.exe`

## 1.6.5 — 5 декабря 2026

### Русский

#### SoundCloud Go+

- Треки, доступные по подписке SoundCloud Go+, теперь запрашиваются с OAuth-токеном аккаунта: авторизованный сервер отдаёт полные HLS/MP3-потоки вместо превью и DRM-заглушек.
- Ошибка «Трек доступен только в SoundCloud Go+» появляется только после ответа сервера с `policy: SNIP` или HTTP 403. Если подписка активна, трек запускается.
- Если токен истёк, приложение предлагает войти заново, а не сообщает об отсутствии подписки.
- HLS воспроизводится через `hls.js` для `audio/mp4` и `audio/mpeg`.

#### Плеер

- Перемешивание очереди: кнопка в плеере, «Перемешать» в лайках и сохранение настройки.
- Улучшен визуализатор: три режима, HLS/процедурный fallback, ограничение 30 FPS и остановка на паузе и в скрытом окне.

### English

#### SoundCloud Go+

- Tracks available with SoundCloud Go+ are now resolved with the account OAuth token: the authenticated server returns full HLS/MP3 streams instead of previews and DRM-only placeholders.
- The “Track is available only in SoundCloud Go+” error now appears only after the server responds with `policy: SNIP` or HTTP 403. With an active subscription the track plays.
- If the token has expired, the app asks you to sign in again instead of reporting a missing subscription.
- HLS playback via `hls.js` supports `audio/mp4` and `audio/mpeg`.

#### Player

- Queue shuffling: player button, “Shuffle” in likes and a persisted setting.
- Improved visualizer: three modes, HLS/procedural fallback, 30 FPS cap and stop on pause or when the window is hidden.

**Windows:** `SoundCloud Mod-Setup-1.6.5.exe` · `SoundCloud Mod-Portable-1.6.5.exe`

## 1.6.4 — 5 декабря 2026

### Русский

#### Стабильность и производительность

- Кеш профилей и артистов, а также плейлистов теперь живёт 5 минут, кеш текстов песен — 10 минут: повторное открытие страниц и караоке не создаёт лишних запросов.
- Кеш профилей сбрасывается после лайков, лайков плейлистов, подписок, репостов и смены аккаунта, поэтому флаги «нравится» и «подписан» не устаревают.
- Параллельные запросы `client_id` объединяются в один скрейп; поиск игнорирует устаревшие ответы, а переход на другую страницу отменяет ожидающий поиск.
- Синхронизация лайков и библиотеки проверяет аккаунт после каждого запроса — данные старого профиля не попадут в новый.
- Discord RPC и проверка обновлений запускаются после появления окна и больше не задерживают первый кадр интерфейса.
- Обложки и аватары в списках загружаются лениво с `decoding="async"`; фоновые эффекты и визуализатор по-прежнему ограничены 30 FPS и полностью останавливаются при выключении или скрытии окна.
- Убраны неиспользуемый код, дубли CSS и отладочные логи; интерфейс профиля полностью переведён на русский.
- Проверены догрузка треков плейлиста (больше 5), синхронизация лайков плейлистов, караоке, миксы без повторов и обложки Discord RPC.

### English

#### Stability and performance

- Profiles and artists as well as playlists are now cached for 5 minutes, lyrics for 10 minutes; revisiting pages and karaoke no longer creates redundant requests.
- The profile cache is invalidated after track likes, playlist likes, follows, reposts and account changes, so liked/following flags stay fresh.
- Concurrent `client_id` requests share a single scrape; search ignores stale responses, and navigating away cancels a pending search.
- Likes and library sync re-check the account after every request, so data from a previous profile cannot leak into a new one.
- Discord RPC and update checks start after the window appears and no longer delay the first frame.
- List covers and avatars load lazily with `decoding="async"`; background effects and the visualizer remain capped at 30 FPS and stop completely when disabled or hidden.
- Removed dead code, duplicate CSS and leftover debug logs; the profile UI is fully localized to Russian.
- Verified playlist track hydration (more than 5 tracks), playlist-like sync, karaoke, Mixes without repeats and Discord RPC covers.

**Windows:** `SoundCloud Mod-Setup-1.6.4.exe` · `SoundCloud Mod-Portable-1.6.4.exe`

## 1.6.3 — 5 декабря 2026

### Русский

#### Лайки плейлистов

- На экране плейлиста появилось сердечко рядом с «Слушать всё» и «Перемешать»; у лайкнутых плейлистов оно заполнено акцентным цветом.
- На карточках плейлистов в поиске и профиле добавлено компактное сердечко, которое появляется при наведении.
- Лайк и анлайк синхронизируются с аккаунтом SoundCloud через `PUT`/`DELETE /users/{id}/playlist_likes/{playlistId}`; предусмотрен резервный запрос через `soundcloud.com`.
- Состояние проверяется по `/me/playlist_likes/ids` и кэшируется, поэтому сердечки не создают лишних запросов.
- После изменения сразу обновляются **Библиотека → Плейлисты** и локальный кэш; при открытии вкладки список освежается с SoundCloud.
- Сердечко обновляется оптимистично, а при ошибке или неавторизованном аккаунте возвращается в прежнее состояние и показывается уведомление.
- Включает исправление метаданных треков плейлиста из 1.6.2.

### English

#### Playlist likes

- The playlist screen now has a heart next to «Play all» and «Shuffle»; liked playlists show a filled accent heart.
- Playlist cards in search and profiles have a compact heart that appears on hover.
- Likes and unlikes sync to the SoundCloud account via `PUT`/`DELETE /users/{id}/playlist_likes/{playlistId}`, with a fallback request through `soundcloud.com`.
- Like state is checked via `/me/playlist_likes/ids` and cached, so hearts do not create unnecessary requests.
- **Library → Playlists** and the local cache update immediately after a change; the list refreshes from SoundCloud when the tab is opened.
- The heart updates optimistically and rolls back with a toast on API or auth errors.
- Includes the playlist track metadata fix from 1.6.2.

**Windows:** `SoundCloud Mod-Setup-1.6.3.exe` · `SoundCloud Mod-Portable-1.6.3.exe`

## 1.6.2 — 5 декабря 2026

### Русский

#### Исправления

- Исправлен экран плейлиста: треки после первых пяти больше не отображаются как «Без названия», «Неизвестный автор» и `0:00`.
- Недостающие метаданные дозагружаются пачками по 50 через `/tracks?ids=...` и объединяются с исходным плейлистом в правильном порядке.
- Пока идёт дозагрузка, вместо пустых строк показывается скелетон и статус «Загружаю треки плейлиста…».

### English

#### Fixes

- Fixed the playlist screen: tracks after the first five no longer appear as “Untitled”, “Unknown artist” and `0:00`.
- Missing metadata is fetched in chunks of 50 via `/tracks?ids=...` and merged back into the original playlist order.
- A skeleton and a “Loading playlist tracks…” status are shown while the metadata is being fetched.

**Windows:** `SoundCloud Mod-Setup-1.6.2.exe` · `SoundCloud Mod-Portable-1.6.2.exe`

## 1.6.1 — 5 декабря 2026

### Русский

#### Плейлисты и альбомы

- Полноценные плейлисты вместо перехода на сайт: вкладки **Playlists** и **Albums** в профиле открывают собственный экран приложения.
- Глобальный поиск теперь ищет не только треки и пользователей, но и плейлисты SoundCloud.
- В **Библиотеке** появились вкладки «Треки» и «Плейлисты»: свои плейлисты и сохранённые подборки загружаются через `/me/playlists` и `/me/likes/playlists`.
- Новый экран плейлиста: обложка, название, автор, количество треков, полный список композиций, кнопки «Слушать всё» и «Перемешать».
- Карточки плейлистов показывают обложку, название, автора и число треков; треки открываются в плеере без перехода в браузер.

#### Производительность и энергопотребление

- Прогресс трека обновляется напрямую через DOM (`transform`/`clip-path`) без перерисовки интерфейса.
- Текстовый таймер пересчитывается строго один раз в секунду, а не на каждом `timeupdate`.
- Визуализатор и фоновые эффекты ограничены **30 FPS**; при выключенном визуализаторе `requestAnimationFrame` полностью останавливается.
- Убраны постоянные анимации `box-shadow` и градиентов у неактивных элементов; пульсация переведена на `transform`/`opacity`.
- `backdrop-filter` ограничен для крупных панелей и полностью убран у полноэкранных затемнений.
- Списки треков рендерятся лениво, поэтому большие плейлисты не создают сотни DOM-узлов сразу.

#### Безопасность

- OAuth-токен SoundCloud и ключ YouTube API хранятся только локально в зашифрованном виде через Electron `safeStorage`; старые открытые значения автоматически мигрируют при первом запуске.
- Токен не передаётся в renderer — интерфейс получает только флаг авторизации.
- Внешние ссылки открываются только в системном браузере и только по схеме `https://`; `file://`, `javascript:`, `data:` и другие схемы блокируются.
- Сохранены `contextIsolation: true`, `nodeIntegration: false` и `sandbox: true`; навигация внутри окна разрешена только на локальный `index.html`.
- Названия треков, плейлистов, профили, описания и тексты песен экранируются перед вставкой в HTML.

#### Миксы и оформление

- Улучшен анти-повтор миксов: история прослушиваний учитывается между поколениями, дубликаты и треки тех же исполнителей подряд отсекаются.
- Цветные бейджи источников SoundCloud/YouTube следуют акцентному цвету выбранной темы.
- Аккуратные исправления интерфейса: навигация назад из плейлиста, состояние вкладок библиотеки, карточки профиля и пустые состояния.

### English

#### Playlists and albums

- Full in-app playlists: the **Playlists** and **Albums** profile tabs now open a native view instead of the SoundCloud website.
- Global search now returns SoundCloud playlists alongside tracks and users.
- **Library** has «Tracks» and «Playlists» tabs, loading the user's own playlists and liked playlists via `/me/playlists` and `/me/likes/playlists`.
- New playlist screen with cover, title, author, track count, a complete clickable track list, and «Play all» / «Shuffle» actions.
- Playlist cards show cover, title, author and track count; tracks play in the app without opening a browser.

#### Performance and power usage

- Playback progress is updated directly through the DOM (`transform`/`clip-path`) with no UI re-render.
- The text timer updates strictly once per second instead of on every `timeupdate`.
- Visualizer and background effects are capped at **30 FPS**; `requestAnimationFrame` stops completely when the visualizer is off.
- Removed constant `box-shadow` and gradient animations from idle elements; pulsing now uses `transform`/`opacity`.
- `backdrop-filter` is capped on large panels and removed from full-screen overlays.
- Track lists render lazily, so large playlists do not create hundreds of DOM nodes at once.

#### Security

- The SoundCloud OAuth token and YouTube API key are stored locally only, encrypted with Electron `safeStorage`; legacy plaintext values are migrated automatically on first launch.
- The token is never exposed to the renderer — the UI only receives an authenticated flag.
- External links open only in the system browser and only with the `https://` scheme; `file://`, `javascript:`, `data:` and other schemes are blocked.
- Kept `contextIsolation: true`, `nodeIntegration: false` and `sandbox: true`; in-window navigation is limited to the local `index.html`.
- Track names, playlist titles, profiles, descriptions and lyrics are escaped before HTML insertion.

#### Mixes and appearance

- Smarter Mixes anti-repeat: listening history persists across generations, duplicate tracks and adjacent same-artist entries are filtered out.
- SoundCloud/YouTube source badges now follow the active theme accent.
- UI fixes for playlist back navigation, library tab state, profile cards and empty states.

**Windows:** `SoundCloud Mod-Setup-1.6.1.exe` · `SoundCloud Mod-Portable-1.6.1.exe`
