import { APP_LAYOUT_SCRIPT } from './appLayout';
import { START_PATH } from './config';
import { RESPONSIVE_SCRIPT } from './responsive';

/** Messages the page script below sends to the app. */
export type PageMessage =
  | { type: 'fullscreen'; on: boolean }
  | { type: 'tabs'; on: boolean }
  | { type: 'download'; url: string; name: string }
  | { type: 'downloadData'; data: string; mime: string; name: string }
  | { type: 'downloadFailed' }
  | { type: 'adminBlocked' };

export function parseMessage(raw: string): PageMessage | null {
  let m: any;
  try {
    m = JSON.parse(raw);
  } catch {
    return null;
  }
  const text = (...values: unknown[]) => values.every((v) => typeof v === 'string');
  if ((m?.type === 'fullscreen' || m?.type === 'tabs') && typeof m.on === 'boolean') return m;
  if (m?.type === 'download' && text(m.url, m.name)) return m;
  if (m?.type === 'downloadData' && text(m.data, m.mime, m.name)) return m;
  if (m?.type === 'downloadFailed' || m?.type === 'adminBlocked') return m;
  return null;
}

/**
 * Runs inside the web page, so the website itself needs no change. It covers what a WebView
 * does not do like a browser:
 *  - Website-only pages: the landing page opens the start page instead, and a super admin is signed out.
 *  - Full screen (the locked try-on mode): the page asks as usual and the app hides the system bars.
 *  - Download links: passed to the app, which saves the file on the phone.
 *  - The mirror and photo screens fit phones and tablets (responsive.ts).
 *  - Bottom tabs and a profile circle on the shop and user pages (appLayout.ts).
 *  - No zoom jump when an input gets focus.
 * It is injected before and after loading (Android may miss the first), and only takes effect once.
 */
export const PAGE_SCRIPT = `(function () {
  if (window.__tryKaroApp) return;
  window.__tryKaroApp = true;
  var send = function (m) { window.ReactNativeWebView.postMessage(JSON.stringify(m)); };

  // ---- website-only pages
  var leaving = false;
  var blocked = function (url) {
    var to = new URL(url == null ? location.href : url, location.href);
    var path = to.origin === location.origin ? to.pathname.toLowerCase().replace(/\\/+$/, '') : '-';
    var admin = path === '/admin' || path.indexOf('/admin/') === 0;
    if (path !== '' && !admin) return false;
    if (leaving) return true;
    leaving = true;
    document.documentElement.style.visibility = 'hidden';
    var start = function () { location.replace('${START_PATH}'); };
    if (!admin) start();
    else fetch('/api/auth/logout', { method: 'POST' }).then(function (r) {
      if (r.ok) send({ type: 'adminBlocked' });
    }).catch(function () {}).then(start);
    return true;
  };
  ['pushState', 'replaceState'].forEach(function (name) {
    var original = history[name];
    history[name] = function (state, title, url) {
      if (!blocked(url)) original.apply(history, arguments);
    };
  });
  blocked();

  // ---- full screen
  var full = null;
  var setFull = function (el) {
    if (full === el) return;
    full = el;
    send({ type: 'fullscreen', on: !!el });
    document.dispatchEvent(new Event('fullscreenchange'));
  };
  Object.defineProperty(document, 'fullscreenElement', { configurable: true, get: function () { return full; } });
  Object.defineProperty(document, 'fullscreenEnabled', { configurable: true, get: function () { return true; } });
  Element.prototype.requestFullscreen = function () { setFull(this); return Promise.resolve(); };
  document.exitFullscreen = function () { setFull(null); return Promise.resolve(); };
  send({ type: 'fullscreen', on: false });

  // ---- downloads
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[download]');
    if (!a || !a.href) return;
    e.preventDefault();
    var name = a.getAttribute('download') || '';
    if (!/^(blob|data):/.test(a.href)) return send({ type: 'download', url: a.href, name: name });
    fetch(a.href).then(function (r) { return r.blob(); }).then(function (blob) {
      var reader = new FileReader();
      reader.onload = function () {
        send({ type: 'downloadData', data: String(reader.result).split(',')[1] || '', mime: blob.type, name: name });
      };
      reader.onerror = function () { send({ type: 'downloadFailed' }); };
      reader.readAsDataURL(blob);
    }).catch(function () { send({ type: 'downloadFailed' }); });
  }, true);

  // ---- phone and tablet layout
${RESPONSIVE_SCRIPT}
  // ---- bottom tabs, profile circle, try-ons left, no limit controls
  (function () {${APP_LAYOUT_SCRIPT}})();
  // ---- zoom
  var fixZoom = function () {
    var v = document.querySelector('meta[name=viewport]');
    if (v && v.content.indexOf('maximum-scale') < 0) v.content += ', maximum-scale=1';
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixZoom);
  else fixZoom();
})();
true;`;
