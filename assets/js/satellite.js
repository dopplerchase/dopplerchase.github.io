/* Use a 20-minute publication buffer and bounded retries of older frames. */
(() => {
  const panel = document.querySelector('[data-satellite-panel]');
  if (!panel) return;
  const image = panel.querySelector('[data-satellite-image]');
  const link = panel.querySelector('[data-satellite-link]');
  const status = panel.querySelector('[data-satellite-status]');
  const interval = 10 * 60 * 1000;
  const delay = 2 * interval;
  const base = 'https://cdn.star.nesdis.noaa.gov/GOES19/ABI/FD/GEOCOLOR/';
  let visible = false;
  let busy = false;
  let lastAttempt = null;
  let displayedTime = null;

  function frameURL(time) {
    const date = new Date(time);
    const year = date.getUTCFullYear();
    const day = Math.floor((time - Date.UTC(year, 0, 1)) / 86400000) + 1;
    const stamp = String(year) + String(day).padStart(3, '0')
      + String(date.getUTCHours()).padStart(2, '0')
      + String(date.getUTCMinutes()).padStart(2, '0');
    return base + stamp + '_GOES19-ABI-FD-GEOCOLOR-1808x1808.jpg';
  }
  function observationLabel(time) {
    return new Date(time).toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
  }
  function failed() {
    busy = false;
    status.textContent = displayedTime !== null
      ? 'Update unavailable. Showing observation from ' + observationLabel(displayedTime) + '.'
      : 'Satellite imagery temporarily unavailable. Try NOAA STAR using the link below.';
  }
  function refresh() {
    if (!visible || document.hidden || busy || (lastAttempt !== null && Date.now() - lastAttempt < interval)) return;
    lastAttempt = Date.now();
    const target = Math.floor((lastAttempt - delay) / interval) * interval;
    busy = true;
    function attempt(time, remaining) {
      // Never replace the current image with an older observation.
      if (displayedTime !== null && time <= displayedTime) { failed(); return; }
      const next = new Image();
      const url = frameURL(time);
      const timeout = setTimeout(() => finish(false), 15000);
      function finish(success) {
        clearTimeout(timeout);
        next.onload = next.onerror = null;
        if (success) {
          displayedTime = time;
          image.src = url;
          image.hidden = false;
          image.alt = 'GOES-19 GeoColor full-disk observation from ' + observationLabel(time);
          link.href = url;
          status.textContent = 'Observation: ' + observationLabel(time) + '.';
          busy = false;
        } else if (remaining > 0 && visible && !document.hidden) {
          attempt(time - interval, remaining - 1);
        } else {
          failed();
        }
      }
      next.onload = () => finish(true);
      next.onerror = () => finish(false);
      next.src = url;
    }
    // Try 20, 30, 40 and 50 minutes behind the current ten-minute boundary.
    attempt(target, 3);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) refresh();
    }).observe(panel);
  } else {
    visible = true;
    refresh();
  }
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 60000);
})();
