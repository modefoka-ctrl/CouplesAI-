// CouplesAI analytics: Umami Cloud (free, cookieless, no personal data). ON: the Website ID below belongs to this site.
// To point it at another Umami site, change the ID; set it to '' to switch analytics off. It never tracks on localhost.
// Events sent: copy, new_prompt, world_pick, subject, to_full, to_quick, randomize, share_link, help_open, world_sheet (with world and subject only).
var UMAMI_WEBSITE_ID = '29aef75c-aa3f-499c-a0d5-4568146483eb';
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
