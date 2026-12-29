/**
 * App-style navigation for the shop dashboard (/app) and the normal user page (/me).
 *
 *  - Up to 880 wide (where the website turns its sidebar into a strip on top): the tabs become a bar at
 *    the bottom, and a profile circle at the top left opens the name, role and sign out.
 *  - The shop owner's Overview starts with a card of AI try-ons: total, used and left (from /api/me).
 *  - The daily try-on limit is set only by the super admin, so its controls are hidden at every size.
 *
 * The website's own buttons are moved and restyled, never copied, so they keep working as they do there.
 * If the tabs change on the website, update ICONS (same order as the tabs).
 */
const SMALL = '(max-width:880px)';

const ICONS = [
  '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>', // Overview
  '<path d="M12 9.5V8.3a2.3 2.3 0 1 0-2.3-2.3"/><path d="M12 9.5 3.4 16a1.5 1.5 0 0 0 .9 2.7h15.4a1.5 1.5 0 0 0 .9-2.7z"/>', // Garments
  '<rect x="3" y="6" width="12.5" height="12" rx="2.5"/><path d="m15.5 11 5.5-3v8l-5.5-3"/>', // Recordings
  '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 19.5a6.5 6.5 0 0 1 13 0"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4"/><path d="M18 14.2a6.5 6.5 0 0 1 3.5 5.3"/>', // Team
  '<path d="M4 20V11"/><path d="M10 20V4"/><path d="M16 20v-6"/><path d="M21 20H3"/>', // Plan & usage
];

const mask = (shapes: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`,
  )}")`;

const CARD =
  'position:absolute;box-sizing:border-box;width:min(300px,calc(100vw - 32px));background:#fff;border:1px solid #E8E0DA!important;border-radius:18px;padding:18px!important;box-shadow:0 18px 44px rgba(69,18,27,.2)';

const LIMIT_BANNER = '.dash-main>div[style*="rgb(183, 121, 31)"]';

const CSS = `
.dash-main div:has(>div>[aria-label="Decrease limit"]){display:none!important}
${LIMIT_BANNER}>button{display:none!important}
${LIMIT_BANNER}>div>div:nth-child(2){font-size:0!important}
${LIMIT_BANNER}>div>div:nth-child(2)::after{content:'The mirror shows "Come back tomorrow". Contact Try Karo to change the limit.';font-size:15px}
#tk-profile{display:none}
#tk-quota{grid-column:1/-1;background:#fff;border:1px solid #E8E0DA;border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:16px}
#tk-quota:empty{display:none}
#tk-quota .h{display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:space-between;align-items:baseline;font-size:20px;font-weight:700}
#tk-quota .h span{font-size:13px;font-weight:600;color:#5C5557}
#tk-quota .rows{display:flex;flex-wrap:wrap;gap:20px 28px}
#tk-quota .row{flex:1 1 240px;min-width:0;display:flex;flex-direction:column;gap:10px}
#tk-quota .m{font-size:15px;font-weight:600}
#tk-quota .n{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#tk-quota .n div{font-size:13px;color:#5C5557}
#tk-quota .n b{display:block;font-size:26px;line-height:1.25;color:#45121B;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
#tk-quota .n b.w{font-size:17px;line-height:32px}
#tk-quota .n .out b{color:#B3261E}
#tk-quota .bar{height:8px;border-radius:99px;background:#F1EDEA;overflow:hidden}
#tk-quota .bar i{display:block;height:100%;border-radius:99px;background:#6B1D2A}
@media ${SMALL}{
.dash:has(.dash-side)::before{content:"";position:fixed;top:0;left:0;right:0;height:56px;background:#FFF8F1;border-bottom:1px solid #EDE5DE;z-index:29}
.dash-brand{position:fixed;top:0;left:68px;height:56px;padding:0!important;display:flex;align-items:center;font-size:22px!important}
.dash-side{position:fixed!important;top:auto!important;left:0;right:0;bottom:0;box-sizing:border-box;height:calc(56px + var(--tk-b,0px));padding:0 4px var(--tk-b,0px)!important;gap:0!important;justify-content:center;overflow:visible!important;align-items:flex-start!important;background:#fff!important;border-bottom:none!important;border-top:1px solid #EDE5DE}
.dash-side>button{flex:1 1 0!important;max-width:130px;min-width:0;height:55px!important;padding:0 2px!important;flex-direction:column;justify-content:center!important;gap:3px;background:none!important;-webkit-tap-highlight-color:transparent}
.dash-side>button::before{content:"";width:24px;height:24px;background:currentColor;-webkit-mask:var(--tk-i) center/contain no-repeat;mask:var(--tk-i) center/contain no-repeat}
.dash-side>button>span:first-child{max-width:100%;overflow:hidden;text-overflow:ellipsis;font-size:clamp(10px,2.8vw,12px);line-height:15px}
.dash-side>button>span+span{display:none!important}
${ICONS.map((icon, i) => `.dash-side>button:nth-of-type(${i + 1}){--tk-i:${mask(icon)}}`).join('\n')}
.dash-side>button[style*="rgb(246, 232, 234)"]{box-shadow:inset 0 3px #6B1D2A;border-radius:0!important}
.dash-main{padding-top:72px!important;padding-bottom:calc(76px + var(--tk-b,0px))!important}
.tk-keyboard .dash-side>button{display:none!important}
.tk-keyboard .dash-side{height:0;padding:0!important;border:none}
.dash-foot{display:none!important;${CARD};position:fixed;top:60px;left:16px}
.tk-profile-open .dash-foot{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:14px!important;margin:0!important;white-space:normal}
.dash-foot>div{display:block!important;overflow-wrap:anywhere}
.dash-foot button{height:44px!important}
#root header{position:sticky;top:0;z-index:30;height:56px;margin:-24px -20px 0;padding:0 20px 0 68px;background:#FFF8F1;border-bottom:1px solid #EDE5DE}
#root header>div:first-child{font-size:22px!important}
#root header>div:nth-child(2){display:none!important;${CARD};top:60px;left:16px}
.tk-profile-open #root header>div:nth-child(2){display:flex!important;flex-direction:column;align-items:stretch!important;gap:14px!important}
#root header>div:nth-child(2)>button:first-child:not(:last-child){text-align:left;padding:0;overflow-wrap:anywhere}
#root header input{flex:1;width:0!important}
.tk-has-profile #tk-profile{position:fixed;top:8px;left:16px;z-index:31;width:40px;height:40px;padding:0;border:none;border-radius:50%;background:#6B1D2A;color:#fff;font:700 17px Inter,sans-serif;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}
}`;

/** Runs in the page. The rules above do the layout; this adds the profile circle and keeps it in step. */
export const APP_LAYOUT_SCRIPT = `
  var root = null; // the page may not exist yet when this runs
  var circle = null;
  var openProfile = function (on) {
    root.classList.toggle('tk-profile-open', on);
    if (circle) circle.setAttribute('aria-expanded', String(on));
  };
  var profileCard = function () { return document.querySelector('.dash-foot,#root header>div:nth-child(2)'); };

  // The app lets the page reach the bottom edge of the screen only while the tabs are there.
  var tabs = null;
  var tellTabs = function () {
    var on = !!document.querySelector('.dash-side') && window.matchMedia('${SMALL}').matches;
    if (on !== tabs) { tabs = on; send({ type: 'tabs', on: on }); }
  };

  // AI try-ons: total, used and left. The numbers are loaded each time Overview opens.
  var quota = null;
  var num = function (n) { return Number(n || 0).toLocaleString('en-IN'); };
  var fillQuota = function (box) {
    if (!quota) return;
    var hi = /[\u0900-\u097F]/.test(box.nextElementSibling ? box.nextElementSibling.textContent : '');
    if (box.dataset.lang === String(hi)) return;
    box.dataset.lang = String(hi);
    var t = function (en, h) { return hi ? h : en; };
    var row = function (mode, label) {
      var total = quota[mode + '_quota'], used = quota[mode + '_used'], left = quota[mode + '_left'];
      var none = total == null;
      var cell = function (name, value, cls) {
        return '<div class="' + (cls || '') + '"><b' + (value === null ? ' class="w"' : '') + '>' + (value === null ? t('No limit', 'असीमित') : num(value)) + '</b>' + name + '</div>';
      };
      return '<div class="row"><div class="m">' + label + '</div><div class="n">' +
        cell(t('Total', 'कुल'), none ? null : total) + cell(t('Used', 'इस्तेमाल'), used) +
        cell(t('Left', 'बाकी'), none ? null : left, !none && left <= 0 ? 'out' : '') + '</div>' +
        (none ? '' : '<div class="bar"><i style="width:' + (total ? Math.min(100, used / total * 100) : 100) + '%"></i></div>') + '</div>';
    };
    var monthly = quota.quota_period === 'monthly';
    var limited = (quota.plan !== 'photo' && quota.live_quota != null) || (quota.plan !== 'live' && quota.photo_quota != null);
    box.innerHTML = '<div class="h">' + t('AI try-ons', 'AI ट्राई-ऑन') + '<span>' + (!limited ? '' : monthly ? t('This month', 'इस महीने') : t('Your pack', 'आपका पैक')) + '</span></div><div class="rows">' +
      (quota.plan !== 'photo' ? row('live', t('Live try-ons', 'लाइव ट्राई-ऑन')) : '') +
      (quota.plan !== 'live' ? row('photo', t('Photo try-ons', 'फ़ोटो ट्राई-ऑन')) : '') + '</div>';
  };
  var showQuota = function () {
    var box = document.getElementById('tk-quota');
    if (box) return fillQuota(box);
    // Overview's row of cards: today, this month, plan (the loading placeholder looks alike but has .sk).
    var grid = document.querySelector('.dash-main>div[style*="minmax(220px"]');
    if (!grid || grid.querySelector('.sk')) return;
    box = document.createElement('div');
    box.id = 'tk-quota';
    quota = null;
    grid.insertBefore(box, grid.firstChild);
    fetch('/api/me').then(function (r) { return r.ok ? r.json() : null; }).then(function (me) {
      if (!me || !me.shop || me.user.role !== 'owner' || !box.isConnected) return;
      quota = me.shop;
      fillQuota(box);
    }).catch(function () {});
  };

  var refresh = function () {
    tellTabs();
    showQuota();
    var card = profileCard();
    if (root.classList.contains('tk-has-profile') !== !!card) root.classList.toggle('tk-has-profile', !!card);
    if (!card) { if (root.classList.contains('tk-profile-open')) openProfile(false); return; }
    var name = card.querySelector('b,button[title="Change your name"]');
    var text = name ? name.textContent.trim() : '';
    // No name yet, or a number in its place: show a person instead.
    var letter = !text || /^[+0-9]/.test(text) || text.indexOf('Add your name') === 0 ? '' : Array.from(text)[0].toUpperCase();
    // While the name is being edited the button is gone: keep the last letter.
    if (name && circle.dataset.letter !== letter) {
      circle.dataset.letter = letter;
      if (letter) circle.textContent = letter;
      else circle.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>';
    }
    // Roles table: the daily limit is not something a shop can change.
    document.querySelectorAll('.dash-main td:first-child').forEach(function (td) {
      if (td.textContent === 'Change the daily limit' && !td.parentElement.hidden) td.parentElement.hidden = true;
    });
  };
  var startLayout = function () {
    if (circle || !document.body) return;
    root = document.documentElement;
    var style = document.createElement('style');
    style.textContent = ${JSON.stringify(CSS)};
    document.head.appendChild(style);
    circle = document.createElement('button');
    circle.id = 'tk-profile';
    circle.type = 'button';
    circle.setAttribute('aria-label', 'Profile');
    circle.setAttribute('aria-expanded', 'false');
    document.body.appendChild(circle);
    // Capture phase, so the tap is judged before the page changes what was tapped.
    document.addEventListener('click', function (e) {
      if (circle.contains(e.target)) return openProfile(!root.classList.contains('tk-profile-open'));
      // A tab opens at its top, not at the last tab's scroll position.
      if (e.target.closest && e.target.closest('.dash-side>button')) window.scrollTo(0, 0);
      var card = profileCard();
      if (!card || !card.contains(e.target)) openProfile(false);
    }, true);
    new MutationObserver(refresh).observe(document.getElementById('root') || document.body, { childList: true, subtree: true, characterData: true });
    refresh();
    keyboard();
    window.addEventListener('resize', keyboard);
  };
  // Android makes the page shorter while the keyboard is open: hide the bottom bar then.
  var tallest = {};
  var keyboard = function () {
    var w = window.innerWidth, h = window.innerHeight;
    tallest[w] = Math.max(tallest[w] || 0, h);
    tellTabs();
    root.classList.toggle('tk-keyboard', h < tallest[w] - 150);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startLayout);
  else startLayout();
`;
