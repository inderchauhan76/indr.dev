type State =
  | 'idle'
  | 'welcome'
  | 'reading'
  | 'confused'
  | 'sleeping'
  | 'celebration'
  | 'search'
  | 'error'
  | 'theme';
const priority: Record<State, number> = {
  idle: 0,
  reading: 1,
  welcome: 2,
  sleeping: 3,
  confused: 4,
  theme: 5,
  celebration: 6,
  search: 7,
  error: 8,
};
export class BetaMachine {
  state: State;
  private reset?: ReturnType<typeof setTimeout>;
  constructor(public el: HTMLElement) {
    this.state = (el.dataset.initialState || 'idle') as State;
  }
  transition(next: State, duration = 0, force = false) {
    if (!force && priority[next] < priority[this.state]) return;
    clearTimeout(this.reset);
    this.state = next;
    this.el.dataset.state = next;
    if (duration)
      this.reset = setTimeout(
        () =>
          this.transition(
            this.el.dataset.initialState === 'reading' ? 'reading' : 'idle',
            0,
            true,
          ),
        duration,
      );
  }
}
const machines = [...document.querySelectorAll<HTMLElement>('[data-beta]')].map(
  (el) => new BetaMachine(el),
);
const motionAllowed = () =>
  document.documentElement.dataset.motion !== 'off' &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches;
function dispatch(state: State, duration = 0, force = false) {
  machines.forEach((m) => m.transition(state, duration, force));
}
let returning = false;
try {
  returning = !!localStorage.getItem('beta-visited');
  localStorage.setItem('beta-visited', 'true');
} catch {}
machines
  .filter((m) => m.el.classList.contains('beta-hero'))
  .forEach((m) => {
    const bubble = m.el.querySelector('[data-beta-bubble]');
    if (bubble)
      bubble.textContent = returning
        ? 'Back for another iteration?'
        : 'Still figuring out humans…';
    m.transition('welcome', 3500);
  });
const quips = [
  'Still figuring out humans…',
  'It depends.',
  'Everything works in development.',
  'Currently overthinking.',
  'Have you tried turning it off and on?',
];
let quip = 0;
setInterval(() => {
  if (document.hidden || !motionAllowed()) return;
  document
    .querySelectorAll('.beta-hero [data-beta-bubble]')
    .forEach((b) => (b.textContent = quips[++quip % quips.length]));
}, 18000);
document.addEventListener(
  'pointermove',
  (e) => {
    if (!motionAllowed()) return;
    machines.forEach((m) => {
      const r = m.el.getBoundingClientRect();
      const x = Math.max(
        -4,
        Math.min(4, (e.clientX - r.x - r.width / 2) / 100),
      );
      const y = Math.max(
        -3,
        Math.min(3, (e.clientY - r.y - r.height / 2) / 150),
      );
      m.el.style.setProperty('--look-x', `${x}px`);
      m.el.style.setProperty('--look-y', `${y}px`);
    });
  },
  { passive: true },
);
let sleepTimer: ReturnType<typeof setTimeout>;
function wake() {
  if (machines.some((m) => m.state === 'sleeping')) dispatch('idle', 0, true);
  clearTimeout(sleepTimer);
  sleepTimer = setTimeout(() => dispatch('sleeping'), 90000);
}
['pointerdown', 'keydown', 'scroll'].forEach((event) =>
  document.addEventListener(event, wake, { passive: true }),
);
wake();
document.addEventListener('beta-state', ((e: CustomEvent) =>
  dispatch(
    e.detail.state,
    e.detail.duration || 0,
    !!e.detail.force,
  )) as EventListener);
document.querySelector('[data-beta-easter]')?.addEventListener('click', () => {
  dispatch('celebration', 2600);
  document
    .querySelectorAll('.beta-hero [data-beta-bubble]')
    .forEach((b) => (b.textContent = 'You found a feature. Probably.'));
});
if ('IntersectionObserver' in window) {
  const end = document.querySelector('[data-article-end]');
  if (end)
    new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting))
          dispatch('celebration', 3000);
      },
      { threshold: 0.6 },
    ).observe(end);
}
