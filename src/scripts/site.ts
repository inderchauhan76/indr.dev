import { PagefindUI } from '@pagefind/default-ui';
import '@pagefind/default-ui/css/ui.css';
function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
const root = document.documentElement;
const emit = (state: string, duration = 0, force = false) =>
  document.dispatchEvent(
    new CustomEvent('beta-state', { detail: { state, duration, force } }),
  );
document.querySelector('#theme-toggle')?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  store('aib-theme', root.dataset.theme);
  emit('theme', 2200);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute(
      'content',
      root.dataset.theme === 'dark' ? '#111413' : '#F1F2F0',
    );
});
const motionButton = document.querySelector<HTMLButtonElement>(
  '[data-motion-toggle]',
);
function updateMotion() {
  if (motionButton) {
    const off = root.dataset.motion === 'off';
    motionButton.textContent = `Animations: ${off ? 'off' : 'on'}`;
    motionButton.setAttribute('aria-pressed', String(off));
  }
}
updateMotion();
motionButton?.addEventListener('click', () => {
  root.dataset.motion = root.dataset.motion === 'off' ? 'on' : 'off';
  store('beta-motion', root.dataset.motion);
  updateMotion();
});
const statuses = [
  'System status: Thinking.',
  'System status: Overengineering.',
  'System status: Operational-ish.',
  'Human-written. Robot-questioned.',
  'Production ready. Emotionally unavailable.',
];
let statusIndex = 0;
setInterval(() => {
  if (
    document.hidden ||
    root.dataset.motion === 'off' ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return;
  const el = document.querySelector('[data-system-status]');
  if (el) el.textContent = statuses[++statusIndex % statuses.length];
}, 22000);
try {
  if (!sessionStorage.getItem('beta-initialised')) {
    document.body.classList.add('first-visit');
    sessionStorage.setItem('beta-initialised', 'true');
  }
} catch {}
const dialog = document.querySelector<HTMLDialogElement>('#search-dialog');
let searchReady = false;
let searchTrigger: HTMLElement | null = null;
document.querySelectorAll<HTMLElement>('[data-open-search]').forEach((button) =>
  button.addEventListener('click', () => {
    searchTrigger = button;
    dialog?.showModal();
    emit('search', 0, true);
    if (!searchReady) {
      new PagefindUI({
        element: '#pagefind-search',
        showSubResults: true,
        showImages: false,
        resetStyles: false,
      });
      searchReady = true;
    }
  }),
);
function closeSearch() {
  dialog?.close();
  emit('idle', 0, true);
  searchTrigger?.focus();
}
document
  .querySelector('[data-close-search]')
  ?.addEventListener('click', closeSearch);
dialog?.addEventListener('cancel', () => {
  emit('idle', 0, true);
});
dialog?.addEventListener('click', (e) => {
  if (e.target === dialog) closeSearch();
});
document.querySelectorAll<HTMLElement>('.prose pre').forEach((pre) => {
  if (
    pre.dataset.language === 'mermaid' ||
    pre.querySelector('code.language-mermaid')
  )
    return;
  const button = document.createElement('button');
  button.className = 'copy-code';
  button.type = 'button';
  button.textContent = 'Copy';
  button.setAttribute('aria-label', 'Copy code to clipboard');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(
        pre.querySelector('code')?.textContent || '',
      );
      button.textContent = 'Copied ✓';
      button.classList.add('copied');
      setTimeout(() => {
        button.textContent = 'Copy';
        button.classList.remove('copied');
      }, 1800);
    } catch {
      button.textContent = 'Copy unavailable';
    }
  });
  pre.append(button);
});
const progress = document.querySelector<HTMLElement>('[data-reading-progress]');
const article = document.querySelector<HTMLElement>('[data-article-body]');
if (progress && article) {
  const update = () => {
    const rect = article.getBoundingClientRect();
    const distance = Math.max(1, article.offsetHeight - innerHeight * 0.5);
    const value = Math.min(1, Math.max(0, -rect.top / distance));
    progress.style.setProperty('--progress', String(value));
    progress.setAttribute('aria-valuenow', String(Math.round(value * 100)));
  };
  document.addEventListener('scroll', update, { passive: true });
  update();
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document
    .querySelectorAll('[data-reveal]')
    .forEach((el) => observer.observe(el));
  const tocLinks = [
    ...document.querySelectorAll<HTMLAnchorElement>('.article-toc a'),
  ];
  const headings = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting)
          tocLinks.forEach((a) =>
            a.classList.toggle('active', a.hash === `#${e.target.id}`),
          );
      });
    },
    { rootMargin: '-10% 0px -65% 0px' },
  );
  document.querySelectorAll('.prose h2').forEach((h) => headings.observe(h));
}
const mermaidBlocks = [
  ...document.querySelectorAll<HTMLElement>(
    'pre[data-language="mermaid"] code, pre code.language-mermaid',
  ),
];
if (mermaidBlocks.length) {
  const observer = new IntersectionObserver(async (entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    observer.disconnect();
    try {
      const { default: mermaid } = await import('mermaid');
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: root.dataset.theme === 'dark' ? 'dark' : 'neutral',
      });
      for (const [i, block] of mermaidBlocks.entries()) {
        const { svg } = await mermaid.render(
          `mermaid-diagram-${i}`,
          block.textContent || '',
        );
        const figure = document.createElement('div');
        figure.className = 'mermaid-figure';
        figure.innerHTML = svg;
        block.parentElement?.replaceWith(figure);
      }
    } catch {
      mermaidBlocks.forEach((b) =>
        b.parentElement?.setAttribute(
          'aria-label',
          'Diagram source; visual rendering unavailable',
        ),
      );
    }
  });
  mermaidBlocks.forEach((b) => observer.observe(b));
}
