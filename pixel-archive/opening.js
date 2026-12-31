// Also embedded by Memory Lab in the two offline editions.
(() => {
  'use strict'
  const embedded = document.getElementById('zunyi-mp4')
  const source = embedded ? null : new URL('zunyi-echo.mp4?v=echo2', document.currentScript.src)
  const phone = matchMedia('(max-width: 767px), (pointer: coarse) and (max-height: 540px) and (max-width: 1024px)')
  let active = false

  function present(enter, english = false) {
    if (active) return
    if (typeof HTMLDialogElement === 'undefined') return enter()
    active = true
    const label = (zh, en) => english ? en : zh
    const screen = document.createElement('dialog')
    screen.id = 'zunyi-film'
    screen.setAttribute('aria-label', label('辨認・重塑　展覽短片', 'Recognition & Reconstruction – exhibition film'))
    screen.innerHTML = `<style>
      #zunyi-film{position:fixed;inset:0;margin:0;padding:0;border:0;max-width:none;max-height:none;width:100%;height:100%;height:100dvh;overflow:hidden;background:#030811;color:#fff;overscroll-behavior:contain}
      #zunyi-film::backdrop{background:#030811;backdrop-filter:none}
      #zunyi-film video{display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;background:#030811}
      #zunyi-film button{position:absolute;top:max(14px,env(safe-area-inset-top));right:max(16px,env(safe-area-inset-right));cursor:pointer;font:500 14px/1.3 system-ui,sans-serif;letter-spacing:.05em;color:#e6fff9;padding:10px 16px;min-height:44px;background:#050e1acf;border:1px solid #96e5d77a;border-radius:0}
      #zunyi-film button:hover,#zunyi-film button:focus-visible{color:#07141c;background:var(--choice,#a9e9d9)}
      #zunyi-film button.replay{inset:50% auto auto 50%;transform:translate(-50%,-50%)}
      html:has(#zunyi-film[open]){overflow:hidden}
    </style>
    <video playsinline controls preload="none" disablepictureinpicture autofocus></video>
    <button type="button" class="replay" hidden></button>
    <button type="button" class="skip"></button>`
    const film = screen.querySelector('video')
    const replay = screen.querySelector('.replay')
    const skip = screen.querySelector('.skip')
    film.setAttribute('aria-label', screen.getAttribute('aria-label'))
    skip.textContent = label('略過影片　▸', 'Skip film  ▸')
    replay.textContent = label('播放影片　▸', 'Play film  ▸')
    let objectURL, done = false
    function finish(advance) {
      if (done) return
      done = true
      window.removeEventListener('pagehide', leave)
      film.pause()
      film.removeAttribute('src')
      film.load()
      if (objectURL) URL.revokeObjectURL(objectURL)
      screen.close()
      screen.remove()
      active = false
      if (advance) enter()
    }
    function leave() { finish(false) }
    function advance() { finish(true) }
    function play() {
      film.play().catch(err => {
        if (done || err.name === 'AbortError') return
        if (err.name !== 'NotAllowedError') return advance()
        replay.hidden = false
        replay.focus()
      })
    }
    film.onplaying = () => { replay.hidden = true }
    film.onended = film.onerror = skip.onclick = advance
    replay.onclick = play
    screen.oncancel = e => { e.preventDefault(); leave() }
    window.addEventListener('pagehide', leave)
    try {
      if (embedded) {
        const bytes = atob(embedded.textContent)
        const data = new Uint8Array(bytes.length)
        for (let i = 0; i < bytes.length; i++) data[i] = bytes.charCodeAt(i)
        objectURL = URL.createObjectURL(new Blob([data], {type:'video/mp4'}))
      }
      // Choose only on entry. Rotating the device should not restart the film.
      film.src = objectURL || (phone.matches ? new URL('zunyi-portrait.mp4', source).href : source.href)
      document.body.append(screen)
      screen.showModal()
      play()
    } catch { advance() }
  }

  if (embedded) {
    window.playZunyiIntro = present
  } else {
    for (const link of document.querySelectorAll('#pixel-archive .pixel-play')) {
      link.addEventListener('click', event => {
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        present(() => location.assign(link.href), link.lang === 'en')
      })
    }
  }
})()
