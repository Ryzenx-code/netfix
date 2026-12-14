/* ==========================================================================
   SHARED SEAMLESS CROSS-PAGE TRANSITIONS & AMBIENT DARK THEME HELPER
   Prevents white flashes between /, /home, /memories, /wishes, and /secret.
   ========================================================================== */
(function initSeamlessTransitions() {
  const FADE_OUT_MS = 250;

  // Restore visibility when returning via browser Back/Forward cache (bfcache)
  window.addEventListener('pageshow', (event) => {
    document.body.classList.remove('page-fade-out');
    if (event.persisted) {
      document.body.classList.add('page-ready');
    }
  });

  // Smooth fade-in on load for pages that opt into standard cross-page fade
  if (document.body && !document.body.hasAttribute('data-no-auto-fadein')) {
    requestAnimationFrame(() => {
      document.body.classList.add('page-ready');
    });
  }

  let navigating = false;

  function navigate(url) {
    if (!url || navigating) return;
    navigating = true;
    document.body.classList.add('page-fade-out');
    setTimeout(() => {
      window.location.href = url;
    }, FADE_OUT_MS);
  }

  // Intercept internal same-origin anchor clicks automatically
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const anchor = e.target.closest('a[href]');
    if (!anchor) return;
    if (anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;

    const rawHref = anchor.getAttribute('href');
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('javascript:')) {
      return;
    }

    let resolved;
    try {
      resolved = new URL(anchor.href, window.location.origin);
    } catch (_err) {
      return;
    }

    if (resolved.origin !== window.location.origin) return;
    // Ignore same-page hash changes
    if (resolved.pathname === window.location.pathname && resolved.search === window.location.search && resolved.hash) {
      return;
    }

    e.preventDefault();
    navigate(resolved.pathname + resolved.search + resolved.hash);
  });

  window.NFTransitions = {
    navigate
  };
})();
