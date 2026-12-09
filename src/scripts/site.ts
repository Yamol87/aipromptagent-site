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
  const previous = button.textContent;
  button.textContent = 'Copied';
  if (live) live.textContent = 'Prompt copied';
  window.setTimeout(() => {
    button.textContent = previous;
  }, 1600);
});

function placeholderEndpoint(action: string) {
  return /REPLACE_ME|example\.com|TODO/i.test(action);
}

document.addEventListener('submit', async (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.matches('[data-signup]')) return;
  event.preventDefault();
  if (form.querySelector<HTMLInputElement>('[name="company"]')?.value) return;
  const status =
    form.querySelector<HTMLElement>('[data-status]') ??
    form.parentElement?.querySelector<HTMLElement>('[data-status]') ??
    null;
  const endpoint = form.action;
  if (placeholderEndpoint(endpoint) || form.dataset.placeholder === 'true') {
    if (status) status.textContent = 'Coming soon. This signup is not connected yet.';
    return;
  }
  try {
    await fetch(endpoint, { method: 'POST', body: new FormData(form) });
    if (status) status.textContent = 'Thanks. The extra prompts are below.';
    if (form.dataset.unlock === 'true') revealLockedPrompts();
    form.reset();
  } catch {
    if (status) status.textContent = 'Something went wrong. Email support@aipromptagent.ai.';
  }
});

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
  }[];
  for (const prompt of prompts) {
    const article = document.createElement('article');
    article.className = 'prompt-card';
    const top = document.createElement('div');
    top.className = 'prompt-top';
    const title = document.createElement('p');
    title.className = 'prompt-title';
    title.textContent = prompt.title;
    const button = document.createElement('button');
    button.className = 'copy-btn';
    button.type = 'button';
    button.dataset.copy = encodeURIComponent(prompt.body);
    button.textContent = 'Copy';
    top.append(title, button);
    const result = document.createElement('p');
    result.className = 'prompt-result';
    result.textContent = prompt.result;
    const pre = document.createElement('pre');
    pre.className = 'prompt-body';
    pre.textContent = prompt.body;
    article.append(top, result, pre);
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
