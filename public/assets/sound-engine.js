/* ==========================================================================
   SHARED WEB AUDIO SOUND EFFECTS ENGINE (REFINED & SUBTLE)
   - Pure Web Audio synthesis (warm sine/triangle + low-pass BiquadFilterNode)
   - Mute state synced across all pages via localStorage ('nf_sound_muted')
   - Auto-unlocks AudioContext on first user interaction
   ========================================================================== */
(function initSoundEngine() {
  const MUTE_KEY = 'nf_sound_muted';
  let ctx = null;
  let muted = false;
  let lastHoverAt = 0;
  const listeners = new Set();

  try {
    muted = localStorage.getItem(MUTE_KEY) === '1';
  } catch (_e) {
    muted = false;
  }

  function getContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        ctx = new AudioCtx();
      } catch (_e) {
        return null;
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // Silently unlock AudioContext on first pointer or keyboard gesture
  function unlockAudio() {
    const c = getContext();
    if (c && c.state === 'suspended') {
      c.resume().catch(() => {});
    }
    if (c && c.state === 'running') {
      window.removeEventListener('pointerdown', unlockAudio, true);
      window.removeEventListener('keydown', unlockAudio, true);
      window.removeEventListener('touchstart', unlockAudio, true);
    }
  }
  window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
  window.addEventListener('keydown', unlockAudio, { capture: true, passive: true });
  window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });

  function notifyListeners() {
    listeners.forEach((fn) => {
      try {
        fn(muted);
      } catch (_e) {}
    });
  }

  function isMuted() {
    return muted;
  }

  function setMuted(nextMuted) {
    muted = Boolean(nextMuted);
    try {
      localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
    } catch (_e) {}
    notifyListeners();
    return muted;
  }

  function toggleMute() {
    const next = setMuted(!muted);
    if (!next) {
      click();
    }
    if (typeof window.showNetflixToast === 'function') {
      window.showNetflixToast({
        type: next ? 'red' : 'green',
        title: next ? 'Sound Muted' : 'Sound Enabled',
        subtitle: next ? 'UI audio effects paused across pages' : 'Cinematic audio effects active',
        duration: 2100
      });
    }
    return next;
  }

  function onMuteChange(fn) {
    if (typeof fn !== 'function') return () => {};
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  // Helper: create low-pass filtered voice routed to destination (supports detune & filter sweep)
  function createVoice(c, {
    type = 'sine',
    startFreq = 440,
    endFreq = null,
    detune = 0,
    filterFreq = 1600,
    filterEndFreq = null,
    filterQ = 0.7,
    gainPeak = 0.04,
    startTime = null,
    attack = 0.006,
    duration = 0.08
  }) {
    const now = startTime !== null ? startTime : c.currentTime;
    const osc = c.createOscillator();
    const filter = c.createBiquadFilter();
    const gain = c.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, startFreq), now);
    if (detune) {
      osc.detune.setValueAtTime(detune, now);
    }
    if (endFreq !== null && endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.max(40, filterFreq), now);
    if (filterEndFreq !== null && filterEndFreq !== filterFreq) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, filterEndFreq), now + duration * 0.85);
    }
    filter.Q.setValueAtTime(filterQ, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + Math.min(attack, duration * 0.45));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // 1. Ultra-subtle soft muffled tap (380Hz -> 240Hz, 30ms, gain: 0.025)
  function hover() {
    if (muted) return;
    const nowMs = performance.now();
    if (nowMs - lastHoverAt < 65) return;
    lastHoverAt = nowMs;

    const c = getContext();
    if (!c || c.state !== 'running') return;
    createVoice(c, {
      type: 'sine',
      startFreq: 380,
      endFreq: 240,
      filterFreq: 860,
      gainPeak: 0.025,
      attack: 0.004,
      duration: 0.032
    });
  }

  // 2. Warm cinematic soft thud + delicate bell harmonic (130Hz + 587Hz, 110ms, gain: 0.05)
  function click() {
    if (muted) return;
    const c = getContext();
    if (!c) return;
    const now = c.currentTime;
    createVoice(c, {
      type: 'sine',
      startFreq: 130,
      endFreq: 78,
      filterFreq: 420,
      gainPeak: 0.05,
      startTime: now,
      attack: 0.005,
      duration: 0.11
    });
    createVoice(c, {
      type: 'triangle',
      startFreq: 587.33,
      endFreq: 554.37,
      filterFreq: 1750,
      gainPeak: 0.028,
      startTime: now + 0.006,
      attack: 0.005,
      duration: 0.105
    });
  }

  // 3. Crisp, soft-touch muted click (660Hz low-pass filtered, 35ms, gain: 0.045)
  function pinDigit() {
    if (muted) return;
    const c = getContext();
    if (!c) return;
    const now = c.currentTime;
    createVoice(c, {
      type: 'triangle',
      startFreq: 660,
      endFreq: 520,
      filterFreq: 1150,
      gainPeak: 0.045,
      startTime: now,
      attack: 0.003,
      duration: 0.036
    });
  }

  // 4. Low, warm muted double-pulse (155Hz -> 125Hz, 220ms, gain: 0.06)
  function pinError() {
    if (muted) return;
    const c = getContext();
    if (!c) return;
    const now = c.currentTime;
    createVoice(c, {
      type: 'triangle',
      startFreq: 155,
      endFreq: 135,
      filterFreq: 440,
      gainPeak: 0.06,
      startTime: now,
      attack: 0.008,
      duration: 0.1
    });
    createVoice(c, {
      type: 'triangle',
      startFreq: 138,
      endFreq: 125,
      filterFreq: 380,
      gainPeak: 0.06,
      startTime: now + 0.105,
      attack: 0.008,
      duration: 0.115
    });
  }

  // 5. Cinematic multi-layered success swell: D2/A2 sub-bass + sweeping low-pass + detuned D add9 chord
  function playCinematicChord(c, { shimmer = false } = {}) {
    const now = c.currentTime;

    createVoice(c, {
      type: 'sine',
      startFreq: 73.42,
      endFreq: 73.42,
      filterFreq: 160,
      filterEndFreq: 850,
      filterQ: 0.85,
      gainPeak: 0.105,
      startTime: now,
      attack: 0.06,
      duration: 1.02
    });
    createVoice(c, {
      type: 'triangle',
      startFreq: 110.0,
      endFreq: 110.0,
      filterFreq: 160,
      filterEndFreq: 850,
      filterQ: 0.8,
      gainPeak: 0.068,
      startTime: now + 0.02,
      attack: 0.06,
      duration: 0.98
    });

    const add9 = [
      { freq: 293.66, delay: 0.03, gain: 0.042 },
      { freq: 369.99, delay: 0.065, gain: 0.036 },
      { freq: 440.00, delay: 0.10, gain: 0.044 },
      { freq: 659.25, delay: 0.145, gain: 0.038 }
    ];

    add9.forEach((n) => {
      createVoice(c, {
        type: 'triangle',
        startFreq: n.freq,
        detune: -4,
        filterFreq: 420,
        filterEndFreq: 1750,
        filterQ: 0.7,
        gainPeak: n.gain,
        startTime: now + n.delay,
        attack: 0.06,
        duration: 0.95
      });
      createVoice(c, {
        type: 'sine',
        startFreq: n.freq,
        detune: 4,
        filterFreq: 520,
        filterEndFreq: 2100,
        filterQ: 0.65,
        gainPeak: n.gain * 0.9,
        startTime: now + n.delay + 0.008,
        attack: 0.06,
        duration: 0.95
      });
    });

    if (shimmer) {
      [587.33, 880.0].forEach((freq, idx) => {
        createVoice(c, {
          type: 'sine',
          startFreq: freq,
          detune: idx === 0 ? -3 : 3,
          filterFreq: 900,
          filterEndFreq: 2600,
          gainPeak: 0.036,
          startTime: now + 0.22 + idx * 0.07,
          attack: 0.06,
          duration: 0.92
        });
      });
    }
  }

  function unlock() {
    if (muted) return;
    const c = getContext();
    if (!c) return;
    playCinematicChord(c, { shimmer: false });
  }

  function adBlock() {
    if (muted) return;
    const c = getContext();
    if (!c) return;
    const now = c.currentTime;
    createVoice(c, {
      type: 'triangle',
      startFreq: 245,
      endFreq: 162,
      filterFreq: 680,
      gainPeak: 0.068,
      startTime: now,
      attack: 0.006,
      duration: 0.11
    });
    createVoice(c, {
      type: 'triangle',
      startFreq: 210,
      endFreq: 138,
      filterFreq: 540,
      gainPeak: 0.065,
      startTime: now + 0.095,
      attack: 0.006,
      duration: 0.14
    });
  }

  // 6. Arcade-luxe Dino game sounds
  function gameJump() {
    if (muted) return;
    const c = getContext();
    if (!c) return;
    createVoice(c, {
      type: 'sine',
      startFreq: 290,
      endFreq: 560,
      filterFreq: 1650,
      gainPeak: 0.052,
      attack: 0.005,
      duration: 0.095
    });
  }

  function gameMilestone() {
    if (muted) return;
    const c = getContext();
    if (!c) return;
    const now = c.currentTime;
    createVoice(c, {
      type: 'triangle',
      startFreq: 523.25,
      endFreq: 523.25,
      filterFreq: 1850,
      gainPeak: 0.058,
      startTime: now,
      attack: 0.008,
      duration: 0.16
    });
    createVoice(c, {
      type: 'sine',
      startFreq: 783.99,
      endFreq: 783.99,
      filterFreq: 2100,
      gainPeak: 0.065,
      startTime: now + 0.085,
      attack: 0.008,
      duration: 0.28
    });
  }

  function gameOver() {
    if (muted) return;
    const c = getContext();
    if (!c) return;
    const now = c.currentTime;
    createVoice(c, {
      type: 'triangle',
      startFreq: 160,
      endFreq: 68,
      filterFreq: 420,
      gainPeak: 0.085,
      startTime: now,
      attack: 0.006,
      duration: 0.24
    });
    createVoice(c, {
      type: 'sine',
      startFreq: 105,
      endFreq: 52,
      filterFreq: 260,
      gainPeak: 0.075,
      startTime: now + 0.04,
      attack: 0.008,
      duration: 0.22
    });
  }

  function gameWin() {
    if (muted) return;
    const c = getContext();
    if (!c) return;
    playCinematicChord(c, { shimmer: true });
  }

  // Reusable mute/unmute SVG markup + button binder
  const ICON_ON = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
  const ICON_OFF = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;

  function bindMuteButton(btn) {
    if (!btn) return;
    const render = () => {
      btn.innerHTML = muted ? ICON_OFF : ICON_ON;
      btn.setAttribute('aria-pressed', muted ? 'true' : 'false');
      btn.setAttribute('aria-label', muted ? 'Unmute UI sounds' : 'Mute UI sounds');
      btn.title = muted ? 'Sound Off — Click to Unmute' : 'Sound On — Click to Mute';
      btn.classList.toggle('is-muted', muted);
    };
    render();
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMute();
    });
    onMuteChange(render);
  }

  // Keep mute synced if changed in another tab
  window.addEventListener('storage', (e) => {
    if (e.key === MUTE_KEY) {
      muted = e.newValue === '1';
      notifyListeners();
    }
  });

  window.SoundFX = {
    hover,
    click,
    pinDigit,
    pinError,
    unlock,
    adBlock,
    gameJump,
    gameMilestone,
    gameOver,
    gameWin,
    isMuted,
    setMuted,
    toggleMute,
    onMuteChange,
    bindMuteButton
  };
})();
