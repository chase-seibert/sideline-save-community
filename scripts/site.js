(function() {
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', '29390244960628015');
  window.fbq('track', 'PageView');

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-7KPLTQGLSL');

  document.addEventListener('click', function(event) {
    var downloadLink = event.target.closest('a[data-download-placement]');
    if (downloadLink) {
      window.fbq('trackCustom', 'AppStoreClick', {
        page_path: window.location.pathname,
        download_placement: downloadLink.getAttribute('data-download-placement')
      });
      window.gtag('event', 'download_click', {
        page_path: window.location.pathname,
        download_placement: downloadLink.getAttribute('data-download-placement')
      });
      return;
    }

    var waitlistLink = event.target.closest('a[data-waitlist-placement]');
    if (waitlistLink) {
      window.gtag('event', 'waitlist_click', {
        page_path: window.location.pathname,
        waitlist_placement: waitlistLink.getAttribute('data-waitlist-placement')
      });
    }
  });
}());
