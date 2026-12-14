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
      // Subtle confirmation feedback when unmuting
      click();
    }
    return next;
  }

  function onMuteChange(fn) {
    if (typeof fn !== 'function') return () => {};
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  // Helper: create low-pass filtered voice routed to destination
  function createVoice(c, {
    type = 'sine',
    startFreq = 440,
    endFreq = null,
    filterFreq = 1600,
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
    if (endFreq !== null && endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(filterQ, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + Math.min(attack, duration * 0.4));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);

    osc.start(now);
    osc.stop(now + duration + 0.015);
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

  // 5. Warm Netflix-inspired sub-swell + soft C4 -> G4 harmonic chime (600ms decay, gain: 0.09)
  function unlock() {
    if (muted) return;
    const c = getContext();
    if (!c) return;
    const now = c.currentTime;

    // Warm low sub-swell
    createVoice(c, {
      type: 'sine',
      startFreq: 65.41,
      endFreq: 98.0,
      filterFreq: 240,
      gainPeak: 0.085,
      startTime: now,
      attack: 0.09,
      duration: 0.62
    });
    // C4 -> G4 soft harmonic chime
    createVoice(c, {
      type: 'triangle',
      startFreq: 261.63,
      endFreq: 261.63,
      filterFreq: 1100,
      gainPeak: 0.07,
      startTime: now + 0.04,
      attack: 0.02,
      duration: 0.42
    });
    createVoice(c, {
      type: 'sine',
      startFreq: 392.0,
      endFreq: 392.0,
      filterFreq: 1450,
      gainPeak: 0.09,
      startTime: now + 0.15,
      attack: 0.025,
      duration: 0.6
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
    const now = c.currentTime;
    const chord = [261.63, 329.63, 392.0, 523.25, 659.25];
    chord.forEach((freq, i) => {
      createVoice(c, {
        type: i >= 3 ? 'sine' : 'triangle',
        startFreq: freq,
        endFreq: freq,
        filterFreq: 2000,
        gainPeak: i === chord.length - 1 ? 0.095 : 0.068,
        startTime: now + i * 0.065,
        attack: 0.015,
        duration: 0.62
      });
    });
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
