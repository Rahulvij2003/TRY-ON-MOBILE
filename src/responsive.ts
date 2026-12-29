/**
 * Phone and tablet layout for the mirror (/kiosk) and photo try-on (/photo).
 *
 * The website draws these screens for a large display and shrinks the whole picture to fit, so on a
 * phone the text and tiles get tiny. Here phones get a smaller drawing area (so everything is larger)
 * and rows of tiles are stacked. Only screens inside `.stage` change; the website itself is untouched.
 *
 * The website has no class names on these parts, so they are found by their inline styles, as the
 * browser writes them ("flex: 1 1 0%"). If a mirror screen is redesigned on the website, check it here.
 */
const has = (...parts: string[]) => parts.map((p) => `[style*="${p}"]`).join('');

const HEADER = has('padding: 28px 40px 0px', 'space-between');
const BROWSE_HEADER = has('padding: 26px 40px 0px', 'space-between');
const TILES = has('padding: 28px 40px 36px'); // "shop or capture" and "live or photo"
const TYPES = has('repeat(4,'); // garment types and categories
const GARMENTS = has('scroll-snap-type');
const PHOTO_GARMENTS = has('padding: 20px 40px 8px');
const PANELS = has('align-items: center', 'flex-wrap: wrap', 'gap: '); // picture beside text
const GUIDE_CARD = has('left: 28px', 'top: 28px', 'width: 380px');
const GUIDE_FRAME = has('left: 50%', 'top: 6%', 'width: 36%');
const GUIDE_BAR = has('left: 28px', 'right: 28px', 'bottom: 28px');
const SCAN_FRAME = has('left: 30%', 'top: 12%');
const SCAN_CARD = has('left: 30px', 'top: 30px', 'width: 350px');
const SCAN_BUTTON = has('margin-top: -70px');
const LIVE_BAR = has('left: 20px', 'right: 20px', 'top: 18px');
const LIVE_GARMENTS = has('right: 300px', 'bottom: 18px');
const LIVE_SAVE = has('bottom: 30px', 'width: 260px');
const LIVE_NAME = has('left: 30px', 'bottom: 178px');
const PHOTO_HEADER = has('padding: 22px 40px', 'space-between');

/** Phones held upright. The drawing area is 520 wide. */
const PHONE = `
[style*="px 40px"],[style*="px 60px"]{padding-left:20px!important;padding-right:20px!important}
${HEADER},${BROWSE_HEADER}{flex-wrap:wrap;gap:12px!important;padding-top:20px!important}
${HEADER}>div,${BROWSE_HEADER}>div{order:3;flex:1 1 100%;text-align:center;font-size:36px!important;line-height:1.15}
${HEADER}>div>div:first-child{font-size:36px!important}
${TILES}{flex-direction:column;gap:18px!important;padding-top:18px!important;padding-bottom:20px!important;overflow-y:auto}
${TILES}>*{padding-left:0;min-height:0}
${TILES}>button${has('padding: 32px')}{padding:26px!important;flex:1 1 auto!important}
${TILES}>div${has('300px')}{flex:0 1 clamp(210px,calc(var(--tk-h) - 700px),330px)!important}
${TYPES}{grid-template-columns:repeat(2,minmax(0,1fr))!important}
${TYPES}>button{height:auto!important;min-height:96px;padding:10px 14px!important;overflow-wrap:anywhere}
${GARMENTS},${PHOTO_GARMENTS}{flex-wrap:wrap;gap:16px!important;overflow-x:hidden!important;overflow-y:auto!important;align-content:flex-start}
${GARMENTS}>button,${PHOTO_GARMENTS}>button{flex:0 0 calc(50% - 8px)!important;height:350px}
${PANELS}{gap:22px!important;min-height:0;overflow-y:auto;align-content:safe center!important}
${PANELS}${has('gap: 36px')}{gap:14px 12px!important}
${PANELS}>*{max-width:100%;flex-shrink:0}
${PANELS}>${has('width: 520px')},${PANELS}>${has('width: 500px')},${PANELS}>${has('width: 560px')},${PANELS}>${has('width: 580px')},${PANELS}>${has('width: 320px')}{width:460px!important}
${PANELS}>${has('height: 600px')}{width:270px!important;height:470px!important}
${PANELS}>${has('width: 340px', 'height: 640px')}{width:270px!important;height:460px!important}
${PANELS}>${has('height: 590px')},${PANELS}>${has('height: 560px')}{width:290px!important;height:clamp(230px,calc(var(--tk-h) - 610px),430px)!important}
${PANELS} img${has('width: 272px')}{width:190px!important;height:336px!important}
${PANELS}>div>div${has('width: 300px', 'height: 520px')}{width:200px!important;height:336px!important;box-sizing:border-box}
${PANELS} [style*="font-size: 58px"],${PANELS} [style*="font-size: 56px"],${PANELS} [style*="font-size: 54px"],${PANELS} [style*="font-size: 52px"]{font-size:42px!important}
button${PANELS}{gap:26px!important}
button${PANELS} [style*="font-size: 92px"]{font-size:72px!important}
button${PANELS}>${has('width: 560px')}{width:560px!important;max-width:none!important;zoom:.72;margin-top:0!important}
[style*="width: 760px"][style*="border-radius: 36px"]{padding:30px 26px!important;box-sizing:border-box}
[style*="width: 760px"] [style*="font-size: 56px"]{font-size:42px!important}
[style*="width: 760px"] button,[style*="width: 760px"] a{flex:1 1 100%;justify-content:center}
[style*="padding: 0px 160px"]{padding:0 28px!important}
[style*="padding: 0px 160px"] [style*="font-size: 56px"]{font-size:42px!important}
[style*="padding: 0px 160px"] [style*="font-size: 30px"]{font-size:25px!important}
${GUIDE_CARD}{left:20px!important;right:20px!important;top:20px!important;width:auto!important;padding:16px 20px!important}
${GUIDE_CARD}+div{top:auto!important;right:20px!important;bottom:136px!important}
${GUIDE_FRAME}{top:200px!important;bottom:250px!important;width:66%!important}
${GUIDE_BAR}{left:20px!important;right:20px!important;bottom:20px!important}
${GUIDE_BAR}>button:first-child{height:84px!important}
${GUIDE_BAR}>button:last-child{flex:1;height:84px!important;padding:0 12px!important;font-size:28px!important}
${SCAN_FRAME}{left:11%!important;width:78%!important;top:250px!important;height:auto!important;bottom:250px}
${SCAN_CARD}{left:20px!important;right:20px!important;top:98px!important;width:auto!important;padding:16px 20px!important}
${SCAN_CARD}+button{top:20px!important;right:20px!important}
${SCAN_BUTTON}{left:50%;right:auto!important;top:auto!important;bottom:92px;margin:0 0 0 -70px!important}
${LIVE_BAR}{gap:8px!important}
${LIVE_BAR}>div:not([style*="auto"]){padding:0 14px!important;font-size:20px!important;white-space:nowrap}
${LIVE_BAR}>button{padding:0 20px!important}
${LIVE_GARMENTS}{right:20px!important;bottom:116px!important}
${LIVE_SAVE}{left:20px;width:auto!important;bottom:18px!important;height:80px!important}
${LIVE_NAME}{left:20px!important;bottom:280px!important}
${PHOTO_HEADER}{flex-wrap:wrap;gap:14px!important;padding-top:16px!important;padding-bottom:14px!important}
${PHOTO_HEADER}>div:first-child{flex:1 1 100%;display:flex;flex-direction:column;gap:8px;font-size:32px!important}
${PHOTO_HEADER} span>button,${PHOTO_HEADER} span>a{margin:0 26px 0 0!important;padding:8px 0!important;font-size:20px!important;display:inline-block}
${PHOTO_HEADER}>div:nth-child(2){gap:12px!important}
${PHOTO_HEADER}>div:nth-child(2) [style*="font-size: 22px"]{font-size:19px!important}
${PHOTO_HEADER}>button{height:52px!important;padding:0 18px!important}
`;

/** Phones held sideways. The drawing area is 620 high. */
const PHONE_WIDE = `
${HEADER},${BROWSE_HEADER}{padding-top:16px!important}
${TILES}{padding-top:16px!important;padding-bottom:20px!important}
${TILES}>button${has('padding: 32px')}{padding:24px!important}
${GARMENTS}+div>button,${PHOTO_GARMENTS}+div>button{height:68px!important;font-size:28px!important}
${GARMENTS}{padding-top:12px!important}
${PANELS}{min-height:0;overflow-y:auto;align-content:safe center!important}
${PANELS}>${has('height: 600px')},${PANELS}>${has('height: 640px')},${PANELS}>${has('height: 590px')},${PANELS}>${has('height: 560px')}{zoom:.78}
${PANELS} img${has('width: 272px')},${PANELS}>div>div${has('height: 520px')}{zoom:.8}
[style*="width: 760px"][style*="border-radius: 36px"]{padding:26px 34px!important;gap:14px!important}
[style*="width: 760px"] [style*="font-size: 56px"]{font-size:42px!important}
[style*="z-index: 50"]>div${has('border-radius: 36px')}{zoom:.74}
`;

/** Tablets held upright. */
const TABLET = `
${TYPES}{grid-template-columns:repeat(3,minmax(0,1fr))!important}
${TYPES}>button{overflow-wrap:anywhere}
${TILES}{flex-direction:column;overflow-y:auto}
${TILES}>*{min-height:0}
${TILES}>div${has('300px')}{flex:0 1 400px!important}
${GARMENTS},${PHOTO_GARMENTS}{flex-wrap:wrap;overflow-x:hidden!important;overflow-y:auto!important;align-content:flex-start}
${GARMENTS}>button,${PHOTO_GARMENTS}>button{flex:0 0 calc((100% - 40px) / 3)!important;height:420px}
${GUIDE_FRAME}{top:215px!important;bottom:150px!important;width:50%!important}
${SCAN_FRAME}{top:215px!important;height:auto!important;bottom:120px}
`;

/** Prefix every selector, so the rules apply to one kind of screen and only inside the stage. */
const scope = (name: string, rules: string) =>
  rules.trim().split('\n').map((rule) => {
    const at = rule.indexOf('{');
    return rule.slice(0, at).split(/,(?![^[]*\])/).map((s) => `html.${name} .stage>div ${s}`).join(',') + rule.slice(at);
  }).join('');

const CSS =
  'html[class*="tk-phone"] .stage>div{width:var(--tk-w)!important;height:var(--tk-h)!important;transform:scale(var(--tk-s))!important}' +
  scope('tk-phone', PHONE) + scope('tk-phone-wide', PHONE_WIDE) + scope('tk-tablet', TABLET);

/** Runs in the page: adds the rules, and keeps the screen kind in step with rotation and resizing. */
export const RESPONSIVE_SCRIPT = `
  var kinds = ['tk-phone', 'tk-phone-wide', 'tk-tablet'];
  var fit = function () {
    var root = document.documentElement, w = window.innerWidth, h = window.innerHeight;
    if (!root || !w || !h) return;
    var kind = h > w ? (w < 600 ? 'tk-phone' : 'tk-tablet') : h < 500 ? 'tk-phone-wide' : '';
    kinds.forEach(function (k) { root.classList.toggle(k, k === kind); });
    var scale = kind === 'tk-phone' ? w / 520 : h / 620;
    root.style.setProperty('--tk-s', scale);
    root.style.setProperty('--tk-w', w / scale + 'px');
    root.style.setProperty('--tk-h', h / scale + 'px');
    if (!document.getElementById('tk-style') && document.head) {
      var style = document.createElement('style');
      style.id = 'tk-style';
      style.textContent = ${JSON.stringify(CSS)};
      document.head.appendChild(style);
    }
  };
  fit();
  document.addEventListener('DOMContentLoaded', fit);
  window.addEventListener('resize', fit);
`;
