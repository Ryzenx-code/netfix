/* ==========================================================================
   BESTIEFLIX — Animated Netflix-Style In-App Toast Notification System
   Shared across all 5 pages. Self-injects scoped CSS and DOM stack.
   API: window.showNetflixToast(input, opts)
   ========================================================================== */
(function () {
  if (window.showNetflixToast) return;

  const STYLE_ID = 'nf-toast-system-styles';
  const STACK_ID = 'nfToastStack';
  const MAX_TOASTS = 4;

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .nf-toast-stack {
        position: fixed;
        right: 28px;
        bottom: 28px;
        z-index: 9850;
        display: flex;
        flex-direction: column;
        gap: 10px;
        pointer-events: none;
        max-width: 390px;
        width: calc(100vw - 32px);
      }

      .nf-toast-item {
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 13px 16px 15px 18px;
        border-radius: 10px;
        background: rgba(20, 20, 22, 0.94);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.03) inset;
        color: #ffffff;
        font-family: 'Netflix Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
        pointer-events: auto;
        cursor: pointer;
        opacity: 0;
        transform: translateY(24px) scale(0.94);
        transition: transform 0.42s cubic-bezier(0.22, 1.25, 0.36, 1), opacity 0.28s ease;
        will-change: transform, opacity;
      }

      .nf-toast-item.nf-toast-show {
        opacity: 1;
        transform: translateY(0) scale(1);
      }

      .nf-toast-item.nf-toast-hide {
        opacity: 0;
        transform: translateY(12px) scale(0.96);
        transition: transform 0.24s cubic-bezier(0.4, 0, 1, 1), opacity 0.22s ease;
      }

      .nf-toast-accent {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        background: #e5e5e5;
      }

      .nf-toast-item[data-type="red"] .nf-toast-accent {
        background: #e50914;
        box-shadow: 0 0 16px rgba(229, 9, 20, 0.75);
      }

      .nf-toast-item[data-type="green"] .nf-toast-accent {
        background: #46d369;
        box-shadow: 0 0 16px rgba(70, 211, 105, 0.65);
      }

      .nf-toast-item[data-type="info"] .nf-toast-accent {
        background: #38bdf8;
        box-shadow: 0 0 14px rgba(56, 189, 248, 0.55);
      }

      .nf-toast-icon {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 1px;
        background: rgba(255, 255, 255, 0.08);
        color: #fff;
      }

      .nf-toast-item[data-type="red"] .nf-toast-icon {
        background: rgba(229, 9, 20, 0.18);
        color: #ff4d57;
      }

      .nf-toast-item[data-type="green"] .nf-toast-icon {
        background: rgba(70, 211, 105, 0.16);
        color: #46d369;
      }

      .nf-toast-item[data-type="info"] .nf-toast-icon {
        background: rgba(56, 189, 248, 0.16);
        color: #7dd3fc;
      }

      .nf-toast-body {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .nf-toast-title {
        font-size: 0.92rem;
        font-weight: 700;
        line-height: 1.3;
        color: #ffffff;
        letter-spacing: 0.01em;
        word-break: break-word;
      }

      .nf-toast-sub {
        font-size: 0.78rem;
        line-height: 1.35;
        color: rgba(255, 255, 255, 0.7);
        word-break: break-word;
      }

      .nf-toast-progress {
        position: absolute;
        left: 4px;
        right: 0;
        bottom: 0;
        height: 2.5px;
        background: rgba(255, 255, 255, 0.08);
        overflow: hidden;
      }

      .nf-toast-progress-fill {
        width: 100%;
        height: 100%;
        transform-origin: left center;
        background: rgba(255, 255, 255, 0.65);
        animation: nfToastShrink var(--toast-duration, 3000ms) linear forwards;
      }

      .nf-toast-item[data-type="red"] .nf-toast-progress-fill {
        background: linear-gradient(90deg, #e50914, #ff5f68);
      }

      .nf-toast-item[data-type="green"] .nf-toast-progress-fill {
        background: linear-gradient(90deg, #46d369, #86efac);
      }

      .nf-toast-item[data-type="info"] .nf-toast-progress-fill {
        background: linear-gradient(90deg, #38bdf8, #93c5fd);
      }

      @keyframes nfToastShrink {
        from { transform: scaleX(1); }
        to { transform: scaleX(0); }
      }

      @media (max-width: 640px) {
        .nf-toast-stack {
          left: 50%;
          right: auto;
          bottom: 18px;
          transform: translateX(-50%);
          max-width: calc(100vw - 24px);
          width: calc(100vw - 24px);
        }
        .nf-toast-item {
          padding: 12px 14px 14px 16px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureStack() {
    ensureStyles();
    let stack = document.getElementById(STACK_ID);
    if (!stack && document.body) {
      stack = document.createElement('div');
      stack.id = STACK_ID;
      stack.className = 'nf-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      stack.setAttribute('aria-atomic', 'false');
      document.body.appendChild(stack);
    }
    return stack;
  }

  function normalizeType(rawType) {
    const t = String(rawType || 'info').toLowerCase();
    if (t === 'red' || t === 'alert' || t === 'error' || t === 'danger' || t === 'prank') return 'red';
    if (t === 'green' || t === 'success' || t === 'unlock') return 'green';
    return 'info';
  }

  function iconSvg(type) {
    if (type === 'green') {
      return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
    }
    if (type === 'red') {
      return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
    }
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  }

  function showNetflixToast(input, extraOpts) {
    const stack = ensureStack();
    if (!stack) return null;

    let opts;
    if (typeof input === 'string') {
      opts = Object.assign({ title: input }, extraOpts || {});
    } else if (input && typeof input === 'object') {
      opts = Object.assign({}, input);
    } else {
      return null;
    }

    const type = normalizeType(opts.type);
    const title = String(opts.title || '').trim();
    const subtitle = opts.subtitle ? String(opts.subtitle).trim() : '';
    const duration = typeof opts.duration === 'number' && opts.duration >= 1000 ? opts.duration : 3000;

    if (!title && !subtitle) return null;

    while (stack.children.length >= MAX_TOASTS) {
      stack.firstElementChild.remove();
    }

    const item = document.createElement('div');
    item.className = 'nf-toast-item';
    item.setAttribute('data-type', type);
    item.setAttribute('role', 'status');
    item.style.setProperty('--toast-duration', duration + 'ms');

    const accent = document.createElement('div');
    accent.className = 'nf-toast-accent';

    const icon = document.createElement('div');
    icon.className = 'nf-toast-icon';
    icon.innerHTML = iconSvg(type);

    const body = document.createElement('div');
    body.className = 'nf-toast-body';

    const titleEl = document.createElement('div');
    titleEl.className = 'nf-toast-title';
    titleEl.textContent = title;
    body.appendChild(titleEl);

    if (subtitle) {
      const subEl = document.createElement('div');
      subEl.className = 'nf-toast-sub';
      subEl.textContent = subtitle;
      body.appendChild(subEl);
    }

    const progress = document.createElement('div');
    progress.className = 'nf-toast-progress';
    const progressFill = document.createElement('div');
    progressFill.className = 'nf-toast-progress-fill';
    progress.appendChild(progressFill);

    item.appendChild(accent);
    item.appendChild(icon);
    item.appendChild(body);
    item.appendChild(progress);
    stack.appendChild(item);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        item.classList.add('nf-toast-show');
      });
    });

    let dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      item.classList.remove('nf-toast-show');
      item.classList.add('nf-toast-hide');
      setTimeout(() => {
        if (item.parentNode) item.parentNode.removeChild(item);
      }, 260);
    }

    const timer = setTimeout(dismiss, duration);
    item.addEventListener('click', () => {
      clearTimeout(timer);
      dismiss();
    });

    return { dismiss };
  }

  window.showNetflixToast = showNetflixToast;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureStack);
  } else {
    ensureStack();
  }
})();
