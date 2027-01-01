/* Counts that a page was opened, and nothing else: no game, result, address or identifier is sent. */
(() => {
  if (location.origin !== 'https://ridvan.dk' || navigator.doNotTrack === '1' || navigator.globalPrivacyControl || navigator.webdriver) return;
  const view = () => {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', view);
    fetch('https://collect.analytics.tools.scalable.dk/event?event=view', { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true }).catch(() => {}); /* offline: not counted */
  };
  document.addEventListener('visibilitychange', view);
  view();
})();
