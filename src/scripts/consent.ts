// Cookie consent + Google Analytics 4 (Consent Mode v2).
// Defaults are set to "denied" in <head> (Base.astro); gtag.js is only fetched after "Accept".
// The choice lives in localStorage ("aip-consent"), which is not a cookie.

type Choice = 'granted' | 'denied';
type AipWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  aipGaReady?: boolean;
  aipQueue?: [string, Record<string, unknown>][];
  [key: string]: unknown;
};

const KEY = 'aip-consent';
const win = window as AipWindow;
const banner = document.querySelector<HTMLElement>('[data-consent]');

function readChoice(): Choice | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const value = (JSON.parse(raw) as { analytics?: string }).analytics;
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ v: 1, analytics: choice, t: Date.now() }));
  } catch {
    /* storage blocked: the choice only lasts for this page view */
  }
}

if (banner) {
  const gaId = banner.dataset.gaId ?? '';
  let scriptRequested = false;

  const gtag = (...args: unknown[]) => {
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push(args);
  };

  const loadGa = () => {
    win[`ga-disable-${gaId}`] = false;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (scriptRequested) return;
    scriptRequested = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    script.onload = () => {
      gtag('js', new Date());
      gtag('config', gaId);
      win.aipGaReady = true;
      const queued = win.aipQueue ?? [];
      win.aipQueue = [];
      queued.forEach(([name, params]) => gtag('event', name, params));
    };
    document.head.appendChild(script);
  };

  const removeGa = () => {
    win[`ga-disable-${gaId}`] = true;
    gtag('consent', 'update', { analytics_storage: 'denied' });
    win.aipGaReady = false;
    win.aipQueue = [];
    const host = location.hostname;
    const parts = host.split('.');
    const domains = ['', host, `.${host}`, parts.length > 2 ? `.${parts.slice(-2).join('.')}` : ''];
    document.cookie.split(';').forEach((cookie) => {
      const name = cookie.split('=')[0]?.trim() ?? '';
      if (name !== '_ga' && !name.startsWith('_ga_') && name !== '_gid' && !name.startsWith('_gat')) return;
      domains.forEach((domain) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`;
      });
    });
  };

  const setBannerHeight = (visible: boolean) => {
    const height = visible ? banner.offsetHeight : 0;
    document.documentElement.style.setProperty('--consent-h', `${height}px`);
    document.body.classList.toggle('has-consent', visible);
  };

  const show = (focus: boolean) => {
    banner.hidden = false;
    setBannerHeight(true);
    if (focus) banner.querySelector<HTMLElement>('[data-consent-choice]')?.focus();
  };
  const hide = () => {
    banner.hidden = true;
    setBannerHeight(false);
  };

  const apply = (choice: Choice) => {
    saveChoice(choice);
    if (choice === 'granted') loadGa();
    else removeGa();
    hide();
    const status = document.querySelector('#copy-status');
    if (status) status.textContent = choice === 'granted' ? 'Analytics cookies accepted' : 'Analytics cookies rejected';
  };

  banner.querySelectorAll<HTMLButtonElement>('[data-consent-choice]').forEach((button) => {
    button.addEventListener('click', () => apply(button.dataset.consentChoice === 'granted' ? 'granted' : 'denied'));
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.closest('[data-cookie-settings]')) show(true);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !banner.hidden && readChoice()) hide();
  });
  window.addEventListener('resize', () => {
    if (!banner.hidden) setBannerHeight(true);
  });

  const stored = readChoice();
  if (stored === 'granted') loadGa();
  else if (stored === null) show(false);
}
