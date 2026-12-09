/* ==========================================================
   LEYLA OS (English edition) — mode state
   The English site always runs in the Windows 98 look ("Eye Rest"):
   no glitter, no cursive, no motion, and no mode switch.
   Same API as ../../js/mode.js, so app.js and case.js work unchanged.
   ========================================================== */
(function () {
  'use strict';
  var root = document.documentElement;
  var subs = [];
  function apply() {
    root.classList.add('eye-rest');
    root.classList.add('no-motion');
    subs.forEach(function (fn) { try { fn(api); } catch (e) { console.error(e); } });
  }
  var api = {
    get mode() { return 'eyerest'; },
    get eyeRest() { return true; },
    motionOn: function () { return false; },
    set: function () { },
    toggle: function () { },
    setMotion: function () { },
    onChange: function (fn) { subs.push(fn); },
    mount: function () { },
    apply: apply,
  };
  window.LeylaMode = api;
  apply();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
})();
