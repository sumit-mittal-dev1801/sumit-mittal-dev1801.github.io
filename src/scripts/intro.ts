import { requestProjectorRoll } from './crank';

const INTRO_SEEN_KEY = 'my-story:intro-seen';
const CLAP_DURATION_MS = 650;
const FADE_DURATION_MS = 450;
// Slightly longer than the 2.4s start-up animations in Reel.astro and Projector.astro.
const PROJECTOR_STARTUP_MS = 2600;
const STARTING_CLASS = 'is-projector-starting';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function rememberIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, 'true');
  } catch {
    // Storage can be unavailable (private mode); the intro then simply plays again next load.
  }
}

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export function initIntro() {
  const root = document.documentElement;
  const intro = document.querySelector<HTMLElement>('[data-intro-overlay]');
  const page = document.querySelector<HTMLElement>('[data-page]');
  if (!intro || root.dataset.intro !== 'pending') return;

  const clapButton = intro.querySelector<HTMLButtonElement>('[data-intro-clap]');
  const skipButton = intro.querySelector<HTMLButtonElement>('[data-intro-skip]');
  const clapper = intro.querySelector<HTMLElement>('[data-clapper]');
  let isClosing = false;

  // The film starts from the opening scene, so don't let the browser restore an old scroll position.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (page) page.inert = true;
  clapButton?.focus();

  async function revealPage({ withClap }: { withClap: boolean }) {
    if (isClosing) return;
    isClosing = true;
    const isReduced = prefersReducedMotion();

    if (withClap) {
      clapper?.classList.add('clapper--clapped');
      intro?.classList.add('is-clapped');
      if (!isReduced) await wait(CLAP_DURATION_MS);
    }

    intro?.classList.add('is-leaving');
    if (!isReduced) await wait(FADE_DURATION_MS);

    rememberIntroSeen();
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Start the projector in the same frame the dark state lifts, so the cards never flash on early.
    if (!isReduced) startProjector();
    delete root.dataset.intro;
    if (page) page.inert = false;
    document.querySelector<HTMLElement>('#page-title')?.focus({ preventScroll: true });
  }

  function startProjector() {
    if (!page) return;
    page.classList.add(STARTING_CLASS);
    requestProjectorRoll();
    setTimeout(() => page.classList.remove(STARTING_CLASS), PROJECTOR_STARTUP_MS);
  }

  clapButton?.addEventListener('click', () => revealPage({ withClap: true }));
  skipButton?.addEventListener('click', () => revealPage({ withClap: false }));
}
