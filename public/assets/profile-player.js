/* ==========================================================================
   BESTIEFLIX — Shared Full-Screen Netflix Video Player & Prank Pre-Roll Ad
   Used on /memories, /wishes, and /secret (Profile 4 unskippable ad flow).
   API: window.ProfilePlayer.open({
     title, subtitle, duration, backdrop, videoSrc, adVideoSrc, isPrankAd
   })
   ========================================================================== */
(function () {
  if (window.ProfilePlayer) return;

  const STYLE_ID = 'nf-profile-player-styles';
  const OVERLAY_ID = 'playerOverlay';

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .nf-player-overlay {
        position: fixed;
        inset: 0;
        z-index: 9200;
        background: #000000;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.28s ease;
        font-family: 'Netflix Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
      }
      .nf-player-overlay.open {
        opacity: 1;
        pointer-events: auto;
      }

      .nf-player-stage {
        position: absolute;
        inset: 0;
        overflow: hidden;
        background: #000;
      }
      .nf-player-backdrop {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.42;
        filter: blur(3px) saturate(1.1);
        transform: scale(1.04);
      }
      .nf-player-video {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
        background: #000;
        display: none;
        z-index: 2;
      }
      .nf-player-video.active {
        display: block;
      }

      .nf-player-center {
        position: relative;
        z-index: 3;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 0 24px;
        pointer-events: none;
      }
      .nf-player-center.hidden {
        display: none;
      }
      .nf-player-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 14px;
        border-radius: 999px;
        background: rgba(229, 9, 20, 0.22);
        border: 1px solid rgba(229, 9, 20, 0.55);
        color: #fff;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        margin-bottom: 14px;
      }
      .nf-player-center-title {
        font-size: clamp(1.7rem, 4.2vw, 3.1rem);
        font-weight: 900;
        color: #fff;
        letter-spacing: -0.02em;
        text-shadow: 0 8px 30px rgba(0, 0, 0, 0.85);
        margin: 0 0 10px;
      }
      .nf-player-center-sub {
        max-width: 520px;
        font-size: 0.95rem;
        color: rgba(255, 255, 255, 0.76);
        line-height: 1.5;
      }

      .nf-player-top {
        position: relative;
        z-index: 6;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20px 32px;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.86) 0%, rgba(0, 0, 0, 0) 100%);
      }
      .nf-player-back {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 8px 14px;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #fff;
        font-size: 0.92rem;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.18s ease, transform 0.18s ease;
      }
      .nf-player-back:hover {
        background: rgba(255, 255, 255, 0.18);
        transform: translateX(-2px);
      }
      .nf-player-top-title {
        font-size: 0.95rem;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.88);
        text-align: right;
      }

      .nf-player-bottom {
        position: relative;
        z-index: 6;
        padding: 24px 32px 28px;
        background: linear-gradient(0deg, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0) 100%);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .nf-player-bottom.hidden {
        display: none;
      }
      .nf-player-scrubber {
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.24);
        cursor: pointer;
        position: relative;
        overflow: hidden;
      }
      .nf-player-scrubber-fill {
        width: 0%;
        height: 100%;
        background: #e50914;
        border-radius: 999px;
        transition: width 0.12s linear;
      }
      .nf-player-controls-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
      }
      .nf-player-controls-left,
      .nf-player-controls-right {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .nf-player-icon-btn {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.08);
        color: #fff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 0.16s ease, transform 0.16s ease;
      }
      .nf-player-icon-btn:hover {
        background: rgba(255, 255, 255, 0.2);
        transform: scale(1.06);
      }
      .nf-player-time {
        font-size: 0.84rem;
        font-variant-numeric: tabular-nums;
        color: rgba(255, 255, 255, 0.8);
      }

      /* PRANK PRE-ROLL AD LAYER (Profile 4) */
      .nf-ad-layer {
        position: absolute;
        inset: 0;
        z-index: 8;
        display: none;
        flex-direction: column;
        justify-content: space-between;
        background: radial-gradient(circle at 22% 20%, rgba(229, 9, 20, 0.32), transparent 55%),
                    radial-gradient(circle at 80% 80%, rgba(245, 197, 24, 0.22), transparent 55%),
                    #09090d;
      }
      .nf-ad-layer.active {
        display: flex;
      }
      .nf-ad-video {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
        background: #000;
        display: none;
        z-index: 1;
      }
      .nf-ad-video.active {
        display: block;
      }
      .nf-ad-mock {
        position: relative;
        z-index: 2;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 80px 24px 110px;
        text-align: center;
      }
      .nf-ad-mock.hidden {
        display: none;
      }
      .nf-ad-sponsor-card {
        max-width: 560px;
        width: 100%;
        padding: 34px 30px;
        border-radius: 16px;
        background: rgba(18, 18, 22, 0.84);
        border: 1px solid rgba(245, 197, 24, 0.35);
        box-shadow: 0 24px 70px rgba(0, 0, 0, 0.72), 0 0 42px rgba(229, 9, 20, 0.18);
        backdrop-filter: blur(14px);
      }
      .nf-ad-kicker {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(245, 197, 24, 0.16);
        border: 1px solid rgba(245, 197, 24, 0.45);
        color: #facc15;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        margin-bottom: 16px;
      }
      .nf-ad-headline {
        font-size: clamp(1.5rem, 3.6vw, 2.3rem);
        font-weight: 900;
        color: #fff;
        margin: 0 0 10px;
        letter-spacing: -0.02em;
      }
      .nf-ad-desc {
        font-size: 0.94rem;
        color: rgba(255, 255, 255, 0.76);
        line-height: 1.55;
        margin: 0 0 22px;
      }
      .nf-ad-eq {
        display: inline-flex;
        align-items: flex-end;
        gap: 5px;
        height: 28px;
      }
      .nf-ad-eq span {
        width: 5px;
        border-radius: 3px;
        background: linear-gradient(180deg, #facc15, #e50914);
        animation: nfAdEqBounce 0.9s ease-in-out infinite alternate;
      }
      .nf-ad-eq span:nth-child(2) { animation-delay: 0.15s; }
      .nf-ad-eq span:nth-child(3) { animation-delay: 0.3s; }
      .nf-ad-eq span:nth-child(4) { animation-delay: 0.45s; }
      .nf-ad-eq span:nth-child(5) { animation-delay: 0.2s; }
      @keyframes nfAdEqBounce {
        0% { height: 6px; opacity: 0.5; }
        100% { height: 28px; opacity: 1; }
      }

      .nf-ad-top-hud {
        position: absolute;
        top: 20px;
        left: 160px;
        right: 32px;
        z-index: 9;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        pointer-events: none;
      }
      .nf-ad-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 12px;
        border-radius: 6px;
        background: rgba(0, 0, 0, 0.78);
        border: 1px solid rgba(250, 204, 21, 0.42);
        color: #facc15;
        font-size: 0.8rem;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }
      .nf-ad-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #facc15;
        box-shadow: 0 0 8px #facc15;
      }

      .nf-ad-skip-btn {
        position: absolute;
        right: 28px;
        bottom: 36px;
        z-index: 10;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 12px 20px;
        border-radius: 6px;
        background: rgba(16, 16, 18, 0.9);
        border: 1.5px solid rgba(255, 255, 255, 0.72);
        color: #ffffff;
        font-size: 0.95rem;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.75);
        backdrop-filter: blur(8px);
        transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
      }
      .nf-ad-skip-btn:hover {
        background: rgba(34, 34, 38, 0.95);
        border-color: #ffffff;
      }
      .nf-ad-skip-btn.prank-triggered {
        background: rgba(229, 9, 20, 0.92);
        border-color: #ff6b72;
        color: #ffffff;
      }
      .nf-ad-skip-btn.prank-shake {
        animation: nfAdPrankShake 0.44s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
      }
      @keyframes nfAdPrankShake {
        10%, 90% { transform: translateX(-4px); }
        20%, 80% { transform: translateX(6px); }
        30%, 50%, 70% { transform: translateX(-8px); }
        40%, 60% { transform: translateX(8px); }
      }

      .nf-ad-progress-track {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 5px;
        z-index: 10;
        background: rgba(255, 255, 255, 0.18);
        pointer-events: none;
      }
      .nf-ad-progress-fill {
        width: 0%;
        height: 100%;
        background: linear-gradient(90deg, #facc15, #f59e0b);
        transition: width 0.1s linear;
      }

      @media (max-width: 640px) {
        .nf-player-top { padding: 14px 16px; }
        .nf-player-bottom { padding: 16px 16px 22px; }
        .nf-ad-top-hud { top: 14px; right: 16px; }
        .nf-ad-skip-btn { right: 16px; bottom: 26px; padding: 10px 16px; font-size: 0.88rem; }
        .nf-ad-sponsor-card { padding: 24px 18px; }
      }
    `;
    document.head.appendChild(style);
  }

  let dom = null;
  const state = {
    open: false,
    mode: 'idle',
    usingRealVideo: false,
    mockTimer: null,
    mockProgress: 0,
    mockDurationSec: 150,
    mockPaused: false,
    adTimer: null,
    adElapsed: 0,
    adDurationSec: 10,
    currentOpts: null
  };

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function ensureDom() {
    injectStyles();
    if (dom) return dom;

    const overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    overlay.className = 'nf-player-overlay';
    overlay.dataset.profilePlayer = '1';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `
      <div class="nf-player-stage">
        <img class="nf-player-backdrop" id="ppBackdrop" src="" alt="" />
        <video class="nf-player-video" id="ppMainVideo" playsinline preload="metadata"></video>
      </div>

      <div class="nf-player-top">
        <button type="button" class="nf-player-back" id="ppBackBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          Back
        </button>
        <div class="nf-player-top-title" id="ppTopTitle">Now Playing</div>
      </div>

      <div class="nf-player-center" id="ppMockCenter">
        <div class="nf-player-pill">Birthday Feature</div>
        <h2 class="nf-player-center-title" id="ppCenterTitle">Feature Film</h2>
        <p class="nf-player-center-sub" id="ppCenterSub">Drop your local MP4 video into /assets/ to play the full birthday video right here.</p>
      </div>

      <div class="nf-player-bottom" id="ppBottomBar">
        <div class="nf-player-scrubber" id="ppScrubber" title="Seek">
          <div class="nf-player-scrubber-fill" id="ppScrubberFill"></div>
        </div>
        <div class="nf-player-controls-row">
          <div class="nf-player-controls-left">
            <button type="button" class="nf-player-icon-btn" id="ppPlayPauseBtn" aria-label="Play or Pause"></button>
            <button type="button" class="nf-player-icon-btn" id="ppMuteBtn" aria-label="Mute or Unmute"></button>
            <span class="nf-player-time" id="ppTimeLabel">0:00 / 2:30</span>
          </div>
          <div class="nf-player-controls-right">
            <button type="button" class="nf-player-icon-btn" id="ppFullscreenBtn" aria-label="Toggle Fullscreen">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
            </button>
          </div>
        </div>
      </div>

      <div class="nf-ad-layer" id="ppAdLayer">
        <video class="nf-ad-video" id="ppAdVideo" playsinline preload="auto"></video>
        <div class="nf-ad-top-hud">
          <div class="nf-ad-badge" id="ppAdBadge">
            <span class="nf-ad-dot"></span>
            <span id="ppAdCountdownText">Ad · 0:10</span>
          </div>
        </div>
        <div class="nf-ad-mock" id="ppAdMock">
          <div class="nf-ad-sponsor-card">
            <div class="nf-ad-kicker">Sponsored · Birthday Edition</div>
            <h3 class="nf-ad-headline">Official Bestieflix Premiere Ad</h3>
            <p class="nf-ad-desc">
              Brought to you by Infinite Inside Jokes &amp; Midnight Snacks™. Your Secret Vault feature starts automatically once this ad ends.
            </p>
            <div class="nf-ad-eq" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
          </div>
        </div>
        <button type="button" class="nf-ad-skip-btn" id="ppSkipAdBtn">
          Skip Ad ▶|
        </button>
        <div class="nf-ad-progress-track">
          <div class="nf-ad-progress-fill" id="ppAdProgressFill"></div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    dom = {
      overlay,
      backdrop: overlay.querySelector('#ppBackdrop'),
      mainVideo: overlay.querySelector('#ppMainVideo'),
      backBtn: overlay.querySelector('#ppBackBtn'),
      topTitle: overlay.querySelector('#ppTopTitle'),
      mockCenter: overlay.querySelector('#ppMockCenter'),
      centerTitle: overlay.querySelector('#ppCenterTitle'),
      centerSub: overlay.querySelector('#ppCenterSub'),
      bottomBar: overlay.querySelector('#ppBottomBar'),
      scrubber: overlay.querySelector('#ppScrubber'),
      scrubberFill: overlay.querySelector('#ppScrubberFill'),
      playPauseBtn: overlay.querySelector('#ppPlayPauseBtn'),
      muteBtn: overlay.querySelector('#ppMuteBtn'),
      timeLabel: overlay.querySelector('#ppTimeLabel'),
      fullscreenBtn: overlay.querySelector('#ppFullscreenBtn'),
      adLayer: overlay.querySelector('#ppAdLayer'),
      adVideo: overlay.querySelector('#ppAdVideo'),
      adCountdownText: overlay.querySelector('#ppAdCountdownText'),
      adMock: overlay.querySelector('#ppAdMock'),
      skipAdBtn: overlay.querySelector('#ppSkipAdBtn'),
      adProgressFill: overlay.querySelector('#ppAdProgressFill')
    };

    bindEvents();
    return dom;
  }

  function renderPlayIcon(isPaused) {
    if (!dom) return;
    dom.playPauseBtn.innerHTML = isPaused
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
  }

  function renderMuteIcon(isMuted) {
    if (!dom) return;
    dom.muteBtn.innerHTML = isMuted
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  }

  function clearTimers() {
    if (state.mockTimer) {
      clearInterval(state.mockTimer);
      state.mockTimer = null;
    }
    if (state.adTimer) {
      clearInterval(state.adTimer);
      state.adTimer = null;
    }
  }

  function bindEvents() {
    dom.backBtn.addEventListener('click', () => {
      window.SoundFX?.click?.();
      close();
    });

    dom.playPauseBtn.addEventListener('click', () => {
      window.SoundFX?.click?.();
      if (state.usingRealVideo) {
        if (dom.mainVideo.paused) {
          dom.mainVideo.play().catch(() => {});
          renderPlayIcon(false);
        } else {
          dom.mainVideo.pause();
          renderPlayIcon(true);
        }
      } else {
        state.mockPaused = !state.mockPaused;
        renderPlayIcon(state.mockPaused);
      }
    });

    dom.muteBtn.addEventListener('click', () => {
      if (state.usingRealVideo) {
        dom.mainVideo.muted = !dom.mainVideo.muted;
        renderMuteIcon(dom.mainVideo.muted);
      } else {
        const next = dom.muteBtn.dataset.muted !== '1';
        dom.muteBtn.dataset.muted = next ? '1' : '0';
        renderMuteIcon(next);
      }
    });

    dom.scrubber.addEventListener('click', (e) => {
      const rect = dom.scrubber.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      if (state.usingRealVideo && dom.mainVideo.duration) {
        dom.mainVideo.currentTime = ratio * dom.mainVideo.duration;
      } else {
        state.mockProgress = ratio * state.mockDurationSec;
        dom.scrubberFill.style.width = (ratio * 100) + '%';
        dom.timeLabel.textContent = formatTime(state.mockProgress) + ' / ' + formatTime(state.mockDurationSec);
      }
    });

    dom.fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        dom.overlay.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    dom.mainVideo.addEventListener('click', () => {
      if (!state.usingRealVideo) return;
      if (dom.mainVideo.muted) {
        dom.mainVideo.muted = false;
        dom.mainVideo.volume = 1;
        renderMuteIcon(false);
        return;
      }
      if (dom.mainVideo.paused) {
        dom.mainVideo.play().catch(() => {});
        renderPlayIcon(false);
      } else {
        dom.mainVideo.pause();
        renderPlayIcon(true);
      }
    });

    dom.mainVideo.addEventListener('timeupdate', () => {
      if (!state.usingRealVideo || !dom.mainVideo.duration) return;
      const pct = (dom.mainVideo.currentTime / dom.mainVideo.duration) * 100;
      dom.scrubberFill.style.width = pct + '%';
      dom.timeLabel.textContent = formatTime(dom.mainVideo.currentTime) + ' / ' + formatTime(dom.mainVideo.duration);
    });

    dom.mainVideo.addEventListener('ended', () => {
      renderPlayIcon(true);
    });

    dom.skipAdBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      dom.skipAdBtn.classList.remove('prank-shake');
      void dom.skipAdBtn.offsetWidth;
      dom.skipAdBtn.classList.add('prank-shake', 'prank-triggered');
      dom.skipAdBtn.textContent = "You can't stop it 😁";

      window.SoundFX?.adBlock?.();
      window.showNetflixToast?.({
        type: 'alert',
        title: "You can't stop it 😁",
        subtitle: 'Hold tight — this birthday sponsor ad is 100% unskippable!',
        duration: 2800
      });
    });

    window.addEventListener('keydown', (e) => {
      if (!state.open) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    });
  }

  function startMockMainPlayback() {
    state.usingRealVideo = false;
    dom.mainVideo.classList.remove('active');
    dom.mainVideo.pause();
    dom.mainVideo.removeAttribute('src');
    dom.mockCenter.classList.remove('hidden');
    dom.bottomBar.classList.remove('hidden');

    state.mockProgress = 0;
    state.mockDurationSec = 150;
    state.mockPaused = false;
    renderPlayIcon(false);
    renderMuteIcon(false);
    dom.scrubberFill.style.width = '0%';
    dom.timeLabel.textContent = '0:00 / ' + formatTime(state.mockDurationSec);

    clearTimers();
    state.mockTimer = setInterval(() => {
      if (state.mockPaused || !state.open) return;
      state.mockProgress = Math.min(state.mockDurationSec, state.mockProgress + 0.5);
      const pct = (state.mockProgress / state.mockDurationSec) * 100;
      dom.scrubberFill.style.width = pct + '%';
      dom.timeLabel.textContent = formatTime(state.mockProgress) + ' / ' + formatTime(state.mockDurationSec);
      if (state.mockProgress >= state.mockDurationSec) {
        clearTimers();
        renderPlayIcon(true);
      }
    }, 500);
  }

  function startMainVideo(opts) {
    state.mode = 'main';
    clearTimers();
    dom.adLayer.classList.remove('active');
    dom.adVideo.pause();
    dom.adVideo.classList.remove('active');
    dom.adVideo.removeAttribute('src');

    dom.topTitle.textContent = opts.title || 'Now Playing';
    dom.centerTitle.textContent = opts.title || 'Birthday Feature';
    dom.centerSub.textContent = opts.subtitle || 'Drop your local MP4 video into /public/assets/ to play the full birthday feature here.';
    dom.bottomBar.classList.remove('hidden');

    const src = (opts.videoSrc || '').trim();
    if (!src) {
      startMockMainPlayback();
      return;
    }

    let settled = false;
    const revealRealVideo = () => {
      if (settled || !state.open || state.mode !== 'main') return;
      settled = true;
      cleanupVideoListeners();
      state.usingRealVideo = true;
      dom.mockCenter.classList.add('hidden');
      dom.mainVideo.classList.add('active');
    };

    const onError = () => {
      if (settled || !state.open || state.mode !== 'main') return;
      settled = true;
      cleanupVideoListeners();
      startMockMainPlayback();
    };

    function cleanupVideoListeners() {
      dom.mainVideo.removeEventListener('playing', revealRealVideo);
      dom.mainVideo.removeEventListener('canplay', revealRealVideo);
      dom.mainVideo.removeEventListener('error', onError);
    }

    dom.mainVideo.addEventListener('playing', revealRealVideo);
    dom.mainVideo.addEventListener('canplay', revealRealVideo);
    dom.mainVideo.addEventListener('error', onError);

    // Call play() synchronously while user gesture is still active so browsers allow audio over CDN latency
    dom.mainVideo.muted = false;
    dom.mainVideo.volume = 1;
    renderMuteIcon(false);
    renderPlayIcon(false);

    if (dom.mainVideo.getAttribute('src') !== src) {
      dom.mainVideo.src = src;
      dom.mainVideo.load();
    } else {
      try { dom.mainVideo.currentTime = 0; } catch (_) {}
    }

    const playPromise = dom.mainVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        if (!state.open || state.mode !== 'main') return;
        if (err && err.name === 'NotAllowedError') {
          dom.mainVideo.muted = true;
          renderMuteIcon(true);
          dom.mainVideo.play().catch(() => {});
          const unmuteOnce = () => {
            if (!state.open || state.mode !== 'main') return;
            dom.mainVideo.muted = false;
            dom.mainVideo.volume = 1;
            renderMuteIcon(false);
          };
          window.addEventListener('pointerdown', unmuteOnce, { once: true, capture: true });
          window.addEventListener('keydown', unmuteOnce, { once: true, capture: true });
        }
      });
    }
  }

  function startMockAdTimer(opts) {
    dom.adVideo.classList.remove('active');
    dom.adMock.classList.remove('hidden');
    state.adElapsed = 0;
    state.adDurationSec = 10;
    dom.adCountdownText.textContent = 'Ad · 0:10';
    dom.adProgressFill.style.width = '0%';

    clearTimers();
    state.adTimer = setInterval(() => {
      if (!state.open || state.mode !== 'ad') return;
      state.adElapsed += 0.1;
      const remaining = Math.max(0, Math.ceil(state.adDurationSec - state.adElapsed));
      const pct = Math.min(100, (state.adElapsed / state.adDurationSec) * 100);
      dom.adCountdownText.textContent = 'Ad · ' + formatTime(remaining);
      dom.adProgressFill.style.width = pct + '%';

      if (state.adElapsed >= state.adDurationSec) {
        clearTimers();
        window.showNetflixToast?.({
          type: 'success',
          title: 'Ad Complete!',
          subtitle: 'Starting your Secret Vault feature now...',
          duration: 2400
        });
        startMainVideo(opts);
      }
    }, 100);
  }

  function startPrankAd(opts) {
    state.mode = 'ad';
    clearTimers();

    dom.skipAdBtn.classList.remove('prank-shake', 'prank-triggered');
    dom.skipAdBtn.textContent = 'Skip Ad ▶|';
    dom.adProgressFill.style.width = '0%';
    dom.bottomBar.classList.add('hidden');
    dom.mockCenter.classList.add('hidden');
    dom.topTitle.textContent = 'Sponsored Ad';
    dom.adLayer.classList.add('active');

    const adSrc = (opts.adVideoSrc || '').trim();
    const mainSrc = (opts.videoSrc || '').trim();

    // Pre-unlock mainVideo synchronously inside the user's Play click so unmuted
    // playback succeeds automatically when the 10-second prank ad finishes.
    if (mainSrc) {
      dom.mainVideo.src = mainSrc;
      dom.mainVideo.muted = true;
      const unlockAttempt = dom.mainVideo.play();
      if (unlockAttempt && typeof unlockAttempt.then === 'function') {
        unlockAttempt.then(() => {
          if (state.mode === 'ad') {
            dom.mainVideo.pause();
            try { dom.mainVideo.currentTime = 0; } catch (_) {}
            dom.mainVideo.muted = false;
            dom.mainVideo.volume = 1;
          }
        }).catch(() => {
          dom.mainVideo.muted = false;
        });
      }
    }

    if (!adSrc) {
      startMockAdTimer(opts);
      return;
    }

    let settled = false;
    const onAdTimeUpdate = () => {
      if (!dom.adVideo.duration || state.mode !== 'ad') return;
      const rem = Math.max(0, Math.ceil(dom.adVideo.duration - dom.adVideo.currentTime));
      const pct = (dom.adVideo.currentTime / dom.adVideo.duration) * 100;
      dom.adCountdownText.textContent = 'Ad · ' + formatTime(rem);
      dom.adProgressFill.style.width = pct + '%';
    };

    const onAdEnded = () => {
      cleanupAdListeners();
      if (!state.open || state.mode !== 'ad') return;
      window.showNetflixToast?.({
        type: 'success',
        title: 'Ad Complete!',
        subtitle: 'Starting your Secret Vault feature now...',
        duration: 2400
      });
      startMainVideo(opts);
    };

    const onAdReady = () => {
      if (settled || !state.open || state.mode !== 'ad') return;
      settled = true;
      dom.adMock.classList.add('hidden');
      dom.adVideo.classList.add('active');
    };

    const onAdError = () => {
      if (settled || !state.open || state.mode !== 'ad') return;
      settled = true;
      cleanupAdListeners();
      startMockAdTimer(opts);
    };

    function cleanupAdListeners() {
      dom.adVideo.removeEventListener('playing', onAdReady);
      dom.adVideo.removeEventListener('canplay', onAdReady);
      dom.adVideo.removeEventListener('error', onAdError);
      dom.adVideo.removeEventListener('timeupdate', onAdTimeUpdate);
      dom.adVideo.removeEventListener('ended', onAdEnded);
    }

    dom.adVideo.addEventListener('playing', onAdReady);
    dom.adVideo.addEventListener('canplay', onAdReady);
    dom.adVideo.addEventListener('error', onAdError);
    dom.adVideo.addEventListener('timeupdate', onAdTimeUpdate);
    dom.adVideo.addEventListener('ended', onAdEnded);
    dom.adVideo.muted = false;
    dom.adVideo.volume = 1;
    dom.adVideo.src = adSrc;
    dom.adVideo.load();
    const adPlay = dom.adVideo.play();
    if (adPlay && typeof adPlay.catch === 'function') {
      adPlay.catch((err) => {
        if (err && err.name === 'NotAllowedError') {
          dom.adVideo.muted = true;
          dom.adVideo.play().catch(() => {});
        }
      });
    }
  }

  function open(opts) {
    ensureDom();
    const cfg = opts || {};
    state.currentOpts = cfg;
    state.open = true;

    dom.backdrop.src = cfg.backdrop || '';
    document.body.style.overflow = 'hidden';
    dom.overlay.classList.add('open');

    if (cfg.isPrankAd) {
      startPrankAd(cfg);
    } else {
      startMainVideo(cfg);
    }
  }

  function close() {
    if (!dom || !state.open) return;
    state.open = false;
    state.mode = 'idle';
    clearTimers();

    try {
      dom.mainVideo.pause();
      dom.mainVideo.currentTime = 0;
      dom.mainVideo.removeAttribute('src');
      dom.mainVideo.load();
    } catch (_) {}

    try {
      dom.adVideo.pause();
      dom.adVideo.currentTime = 0;
      dom.adVideo.removeAttribute('src');
      dom.adVideo.load();
    } catch (_) {}

    dom.adLayer.classList.remove('active');
    dom.overlay.classList.remove('open');
    document.body.style.overflow = '';
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  window.ProfilePlayer = { open, close };
})();
