/* Upper Harbour analytics.
   Google Analytics 4 loads only after the visitor enables analytics cookies.
   Advertising features stay off. Page addresses are reported without their
   query, except campaign tags, so searches and one-time links never reach Google. */
(function () {
  var ID = 'G-3KSW0FVBL1', KEY = 'uh-analytics-choice', started = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });

  function choice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function reportedAddress() {
    var keep = [], parts = location.search.replace(/^\?/, '').split('&');
    for (var i = 0; i < parts.length; i++) if (/^utm_[a-z_]+=/i.test(parts[i])) keep.push(parts[i]);
    return location.origin + location.pathname + (keep.length ? '?' + keep.join('&') : '');
  }

  // Read once, as the page opens, so campaign tags survive later changes to the address bar.
  var landedAt = reportedAddress(), cameFrom = document.referrer;

  function start() {
    if (started) return; started = true;
    window['ga-disable-' + ID] = false;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', ID, { page_location: landedAt, page_referrer: cameFrom, allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
  }

  function stop() {
    window['ga-disable-' + ID] = true;
    gtag('consent', 'update', { analytics_storage: 'denied' });
    var names = document.cookie.split(';').map(function (c) { return c.split('=')[0].trim(); });
    var host = location.hostname.replace(/^www\./, '');
    names.forEach(function (n) {
      if (n === '_ga' || n.indexOf('_ga_') === 0) {
        document.cookie = n + '=; Max-Age=0; path=/';
        document.cookie = n + '=; Max-Age=0; path=/; domain=.' + host;
      }
    });
  }

  function closeBar() { var b = document.getElementById('uh-cookie-bar'); if (b) b.parentNode.removeChild(b); document.body.style.paddingBottom = ''; }

  function openBar() {
    if (document.getElementById('uh-cookie-bar')) return;
    var on = choice() === 'on';
    var bar = document.createElement('div');
    bar.id = 'uh-cookie-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Cookie preferences');
    bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:200;background:#0F1519;border-top:1px solid rgba(234,240,244,0.13);padding:14px 20px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px 18px;font-family:"DM Sans",-apple-system,"Segoe UI",Helvetica,Arial,sans-serif;font-size:13px;line-height:1.5;color:#B4C1CF;';
    var text = document.createElement('span');
    text.style.cssText = 'max-width:620px;';
    text.innerHTML = 'Upper Harbour uses Google Analytics cookies to understand how visitors find and use this site. <a href="/privacy" style="color:#B4C1CF;text-decoration:none;border-bottom:1px solid rgba(180,193,207,0.4);">Privacy policy</a>';
    function button(label, primary, fn) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = label;
      b.style.cssText = 'font:inherit;font-weight:700;cursor:pointer;padding:8px 16px;border-radius:4px;' + (primary ? 'background:#3DB5A3;color:#0A0E11;border:1px solid #3DB5A3;' : 'background:transparent;color:#EAF0F4;border:1px solid rgba(234,240,244,0.25);');
      b.addEventListener('click', fn); return b;
    }
    var actions = document.createElement('span'); actions.style.cssText = 'display:flex;gap:10px;';
    actions.appendChild(button(on ? 'Keep analytics on' : 'Enable analytics', true, function () { save('on'); start(); closeBar(); }));
    actions.appendChild(button(on ? 'Turn analytics off' : 'No thanks', false, function () { save('off'); stop(); closeBar(); }));
    bar.appendChild(text); bar.appendChild(actions); document.body.appendChild(bar);
    // Leave room so nothing at the foot of the page sits underneath the bar.
    document.body.style.paddingBottom = bar.offsetHeight + 'px';
  }

  function ready(fn) { if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn); }

  if (choice() === 'on') start();
  else if (choice() !== 'off') ready(openBar);

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('[data-cookie-prefs]') : null;
    if (a) { e.preventDefault(); openBar(); }
  });
})();
