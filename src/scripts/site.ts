const navToggle = document.querySelector<HTMLInputElement>('#nav-toggle');
const nav = document.querySelector<HTMLElement>('#site-nav');

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (navToggle) navToggle.checked = false;
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle) navToggle.checked = false;
});

const live = document.querySelector('#copy-status');
const copyTimers = new WeakMap<HTMLButtonElement, number>();

document.addEventListener('click', async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest<HTMLButtonElement>('[data-copy]');
  if (!button) return;
  const text = decodeURIComponent(button.dataset.copy ?? '');
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  if (!button.dataset.copyRest) button.dataset.copyRest = button.textContent ?? '';
  button.textContent = button.dataset.copiedLabel || 'Copied';
  if (live) live.textContent = 'Prompt copied';
  const pending = copyTimers.get(button);
  if (pending) window.clearTimeout(pending);
  const ms = Number(button.dataset.copiedMs || 1600);
  copyTimers.set(
    button,
    window.setTimeout(() => {
      button.textContent = button.dataset.copyRest ?? '';
    }, Number.isFinite(ms) && ms > 0 ? ms : 1600),
  );
});

function placeholderEndpoint(action: string) {
  return !action || /REPLACE_ME|example\.com|TODO/i.test(action);
}

// Email signup (Brevo / MailerLite). The form posts into a hidden iframe so the page does not navigate.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.matches('[data-signup]')) return;
  const status = form.querySelector<HTMLElement>('[data-status]');
  const honeypot = form.querySelector<HTMLInputElement>('input.honeypot');

  // Bot filled the invisible field: drop the submission silently.
  if (honeypot?.value) {
    event.preventDefault();
    return;
  }
  if (form.dataset.placeholder === 'true' || placeholderEndpoint(form.getAttribute('action') ?? '')) {
    event.preventDefault();
    if (status) status.textContent = 'Coming soon. This signup is not connected yet.';
    return;
  }
  // Connected: let the browser submit natively into the hidden iframe (the provider does not allow reading the response).
  window.setTimeout(() => {
    track('generate_lead', { method: form.dataset.lead || 'signup' });
    if (status) status.textContent = form.dataset.success || 'Thanks. Check your inbox to confirm your signup.';
    if (form.dataset.unlock === 'true') revealLockedPrompts();
    form.reset();
  }, 0);
});

function sampleCtaElement(
  prompt: { ctaHref?: string; ctaLabel?: string; ctaDetail?: string },
  primary: boolean,
): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'sample-cta';
  const link = document.createElement('a');
  link.className = primary ? 'btn btn-primary' : 'btn btn-secondary';
  link.href = prompt.ctaHref || '/shop/';
  link.textContent = prompt.ctaLabel || 'See the pack';
  wrap.append(link);
  if (prompt.ctaDetail) {
    const detail = document.createElement('p');
    detail.className = 'cta-detail';
    detail.textContent = prompt.ctaDetail;
    wrap.append(detail);
  }
  return wrap;
}

function revealLockedPrompts() {
  const data = document.querySelector('#locked-prompts');
  const panel = document.querySelector('#locked-prompts-panel');
  if (!(data instanceof HTMLElement) || !(panel instanceof HTMLElement)) return;
  if (panel.childElementCount > 0) {
    panel.removeAttribute('hidden');
    return;
  }
  const prompts = JSON.parse(data.textContent || '[]') as {
    title: string;
    result: string;
    body: string;
    packSlug?: string;
    packName?: string;
    promptCount?: number | null;
    ctaHref?: string;
    ctaLabel?: string;
    ctaDetail?: string;
  }[];
  for (const prompt of prompts) {
    const article = document.createElement('article');
    article.className = 'prompt-card';
    const top = document.createElement('div');
    top.className = 'prompt-top';
    const heading = document.createElement('div');
    if (prompt.packSlug && prompt.packName) {
      const kicker = document.createElement('p');
      kicker.className = 'prompt-kicker';
      const link = document.createElement('a');
      link.href = `/packs/${prompt.packSlug}/`;
      link.textContent = prompt.packName;
      kicker.append(link);
      heading.append(kicker);
    }
    const title = document.createElement('p');
    title.className = 'prompt-title';
    title.textContent = prompt.title;
    heading.append(title);
    const button = document.createElement('button');
    button.className = 'copy-btn';
    button.type = 'button';
    button.dataset.copy = encodeURIComponent(prompt.body);
    button.textContent = 'Copy';
    top.append(heading, button);
    const result = document.createElement('p');
    result.className = 'prompt-result';
    result.textContent = prompt.result;
    const pre = document.createElement('pre');
    pre.className = 'prompt-body';
    pre.textContent = prompt.body;
    article.append(top, result);
    if (prompt.ctaHref && prompt.ctaLabel) article.append(sampleCtaElement(prompt, false));
    article.append(pre);
    if (prompt.ctaHref && prompt.ctaLabel) article.append(sampleCtaElement(prompt, true));
    else if (prompt.packSlug) {
      const more = document.createElement('p');
      more.className = 'prompt-more';
      const moreLink = document.createElement('a');
      moreLink.href = `/packs/${prompt.packSlug}/`;
      moreLink.textContent =
        prompt.promptCount != null ? `${prompt.promptCount} prompts in this pack` : 'See this pack';
      more.append(moreLink);
      article.append(more);
    }
    panel.append(article);
  }
  panel.removeAttribute('hidden');
}

const filterRoot = document.querySelector<HTMLElement>('[data-filters]');
if (filterRoot) {
  const buttons = [...filterRoot.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-category]')];

  function apply(category: string) {
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.filter === category ? 'true' : 'false');
    });
    cards.forEach((card) => {
      const show = category === 'all' || card.dataset.category === category;
      card.toggleAttribute('hidden', !show);
    });
  }

  const fromHash = location.hash.replace('#', '');
  const known = new Set(buttons.map((button) => button.dataset.filter));
  apply(known.has(fromHash) ? fromHash : 'all');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter ?? 'all';
      apply(category);
      const next = category === 'all' ? ' ' : `#${category}`;
      history.replaceState(null, '', next);
    });
  });
}

type Track = (name: string, params?: Record<string, unknown>) => void;

function track(name: string, params?: Record<string, unknown>) {
  const win = window as Window & { aipTrack?: Track };
  win.aipTrack?.(name, params);
}

function itemPayload(id: string, name: string, price: number) {
  return {
    currency: 'USD',
    value: price,
    items: [{ item_id: id, item_name: name, price, quantity: 1 }],
  };
}

const viewed = document.querySelector<HTMLElement>('[data-view-item]');
if (viewed?.dataset.itemId && viewed.dataset.itemName) {
  track(
    'view_item',
    itemPayload(viewed.dataset.itemId, viewed.dataset.itemName, Number(viewed.dataset.price || 0)),
  );
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const link = target.closest<HTMLAnchorElement>('[data-checkout]');
  if (!link?.dataset.checkout || !link.dataset.itemName) return;
  track(
    'begin_checkout',
    itemPayload(link.dataset.checkout, link.dataset.itemName, Number(link.dataset.price || 0)),
  );
});

const bought = new URLSearchParams(location.search).get('pack');
if (bought && document.querySelector('[data-bought-for]')) {
  const match = document.querySelector<HTMLElement>(`[data-bought-for="${CSS.escape(bought)}"]`);
  if (match) {
    match.hidden = false;
    const fallback = document.querySelector<HTMLElement>('[data-bought-fallback]');
    if (fallback) fallback.hidden = true;
  }
  document.querySelectorAll<HTMLElement>('[data-upsell-for], [data-download-for]').forEach((el) => {
    const key = el.dataset.upsellFor || el.dataset.downloadFor;
    if (key === bought) el.hidden = false;
  });
}

function bindDock(sentinel: Element, dock: Element) {
  const observer = new IntersectionObserver(([entry]) => {
    const show = entry ? !entry.isIntersecting : false;
    dock.classList.toggle('is-on', show);
    document.body.classList.toggle('has-dock', show);
  });
  observer.observe(sentinel);
}

const buySentinel = document.querySelector('[data-buy-sentinel]');
const buyDock = document.querySelector('[data-buy-dock]');
if (buySentinel && buyDock) bindDock(buySentinel, buyDock);

const offerSentinel = document.querySelector('[data-offer-sentinel]');
const offerDock = document.querySelector('[data-offer-dock]');
if (offerSentinel && offerDock) bindDock(offerSentinel, offerDock);
