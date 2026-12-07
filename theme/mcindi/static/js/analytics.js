(() => {
  const id = document.currentScript.dataset.measurementId;
  if (!/^G-[A-Z0-9]+$/.test(id) || location.origin !== 'https://www.mcindi.com') return;

  const setting = 'mcindi.analytics.v1';
  const disabled = 'ga-disable-' + id;
  const banner = document.getElementById('analytics-preferences');
  const options = document.getElementById('analytics-settings');
  const decline = document.getElementById('analytics-decline');
  const accept = document.getElementById('analytics-accept');
  let loaded = false;
  window[disabled] = true;

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window[disabled] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(tag);
  }

  function stopAnalytics() {
    window[disabled] = true;
    const names = ['_ga', '_ga_' + id.slice(2)];
    for (const name of names) {
      for (const domain of ['', '; Domain=www.mcindi.com', '; Domain=mcindi.com']) {
        document.cookie = name + '=; Max-Age=0; Path=/; Secure' + domain;
      }
    }
    if (loaded) location.reload();
  }

  function applyChoice(choice) {
    banner.hidden = true;
    options.setAttribute('aria-expanded', 'false');
    if (choice === 'allow') loadAnalytics();
    else stopAnalytics();
  }

  function saveChoice(choice) {
    try {
      localStorage.setItem(setting, choice);
    } catch {
      // If the browser blocks storage, keep analytics off rather than
      // treating a choice we cannot remember as durable consent.
      if (choice === 'allow') {
        document.getElementById('analytics-storage-error').hidden = false;
        return;
      }
    }
    applyChoice(choice);
    options.focus();
  }

  options.hidden = false;
  options.addEventListener('click', () => {
    banner.hidden = false;
    options.setAttribute('aria-expanded', 'true');
    banner.scrollIntoView({ block: 'nearest' });
    decline.focus();
  });
  decline.addEventListener('click', () => saveChoice('deny'));
  accept.addEventListener('click', () => saveChoice('allow'));
  window.addEventListener('storage', (event) => {
    if ((event.key === setting || event.key === null) && event.newValue !== 'allow') {
      stopAnalytics();
    }
  });

  let saved;
  try { saved = localStorage.getItem(setting); } catch {}
  if (saved === 'allow' || saved === 'deny') applyChoice(saved);
  else {
    banner.hidden = false;
    options.setAttribute('aria-expanded', 'true');
  }
})();
