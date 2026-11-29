// CouplesAI analytics: Umami Cloud (free, cookieless, no personal data). DISABLED until you paste a Website ID.
//   1. Sign up free at https://cloud.umami.is   2. Add website   3. Copy its Website ID   4. Paste it between the quotes below, commit.
// Events sent: copy, new_prompt, world_pick, subject, to_full, to_quick, randomize, share_link (with world and subject only).
var UMAMI_WEBSITE_ID = '';
(function () {
  var noop = function () {};
  var host = (typeof location !== 'undefined' && location.hostname) ? location.hostname : '';
  if (!UMAMI_WEBSITE_ID || /^(localhost|127\.|0\.0\.0\.0)/.test(host)) { window.track = noop; return; }
  var s = document.createElement('script');
  s.defer = true; s.src = 'https://cloud.umami.is/script.js';
  s.setAttribute('data-website-id', UMAMI_WEBSITE_ID); s.setAttribute('data-do-not-track', 'true');
  document.head.appendChild(s);
  window.track = function (name, data) {
    try { if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data || {}); } catch (e) {}
  };
})();
