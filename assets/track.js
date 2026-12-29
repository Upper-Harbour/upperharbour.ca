// Keep calls to gtag harmless on pages that do not load the analytics script.
window.gtag = window.gtag || function(){};

// Clean addresses: the .html and /index.html forms go to the page without them.
(function(){var h=location.hostname;if(h!=="www.upperharbour.ca"&&h!=="upperharbour.ca"&&h!=="localhost"&&h!=="127.0.0.1")return;var p=location.pathname,c=p;if(/\/index\.html$/.test(p))c=p.replace(/index\.html$/,"");else if(/\.html$/.test(p)&&p!=="/404.html")c=p.replace(/\.html$/,"");if(c!==p)location.replace(c+location.search+location.hash);})();

// Conversion tracking - fires GA4 events on key CTA clicks
document.addEventListener('click', function(e) {
  var link = e.target.closest('a');
  if (!link) return;
  var href = link.getAttribute('href') || '';
  
  if (href.indexOf('/comply') === 0) {
    gtag('event', 'cta_click', { cta_type: 'comply', cta_text: link.textContent.trim(), page: location.pathname });
  } else if (href.indexOf('calendly.com') > -1) {
    gtag('event', 'cta_click', { cta_type: 'calendly', cta_text: link.textContent.trim(), page: location.pathname });
  } else if (href.indexOf('/vendors') === 0) {
    gtag('event', 'cta_click', { cta_type: 'vendors', cta_text: link.textContent.trim(), page: location.pathname });
  } else if (href.indexOf('/harbourscan') === 0 && !link.classList.contains('nav-cta') && !link.classList.contains('mobile-cta')) {
    gtag('event', 'cta_click', { cta_type: 'harbourscan', cta_text: link.textContent.trim(), page: location.pathname });
  } else if (href.indexOf('/consulting') === 0) {
    gtag('event', 'cta_click', { cta_type: 'consulting', cta_text: link.textContent.trim(), page: location.pathname });
  } else if (href.indexOf('buy.stripe.com') > -1) {
    gtag('event', 'purchase_click', { cta_text: link.textContent.trim(), page: location.pathname });
  }
});
