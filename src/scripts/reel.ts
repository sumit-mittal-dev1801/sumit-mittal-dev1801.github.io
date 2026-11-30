import { initReelGestures } from './reel-gestures';
import { REEL_STEP_EVENT, requestProjectorRoll, type ReelStepDetail } from './crank';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

const ignoreSkippedTransition = () => {
  // A skipped transition still applies the update, so there is nothing to recover.
};

// Morphs the layout change when the browser supports view transitions; otherwise just applies it.
async function animateLayoutChange(update: () => void) {
  const doc = document as ViewTransitionDocument;
  if (!doc.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }
  const transition = doc.startViewTransition(update);
  transition.ready.catch(ignoreSkippedTransition);
  await transition.finished.catch(ignoreSkippedTransition);
}

function getScrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}

const isTypingTarget = (element: Element | null) =>
  element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement || element?.closest('[contenteditable]');

export function initReel() {
  const page = document.querySelector<HTMLElement>('[data-page]');
  const reel = document.querySelector<HTMLElement>('[data-reel]');
  const track = reel?.querySelector<HTMLElement>('[data-reel-track]');
  if (!page || !reel || !track) return;

  const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-reel-card]'));
  let activeCard: HTMLElement | null = null;
  let isChangingCard = false;

  // Ignores clicks that arrive while a card is still opening or closing.
  async function runCardChange(change: () => Promise<void>) {
    if (isChangingCard) return;
    isChangingCard = true;
    try {
      await change();
    } finally {
      isChangingCard = false;
    }
  }

  const findCard = (id: string | undefined) => cards.find((card) => card.dataset.id === id) ?? null;
  const openButtonOf = (card: HTMLElement) => card.querySelector<HTMLButtonElement>('[data-action="open"]');

  function setActive(card: HTMLElement | null) {
    if (activeCard) {
      activeCard.classList.remove('is-active');
      openButtonOf(activeCard)?.setAttribute('aria-expanded', 'false');
    }
    activeCard = card;
    reel?.classList.toggle('is-expanded', card !== null);
    page?.toggleAttribute('data-reel-expanded', card !== null);
    if (card) {
      card.classList.add('is-active');
      openButtonOf(card)?.setAttribute('aria-expanded', 'true');
      // Each opened card starts from its top, and the hidden carousel scroll is reset.
      card.querySelector<HTMLElement>('.reel-card__inner')?.scrollTo({ top: 0 });
      track!.scrollLeft = 0;
    }
  }

  async function openCard(card: HTMLElement) {
    if (card === activeCard) return;
    requestProjectorRoll();
    await animateLayoutChange(() => setActive(card));
    card.querySelector<HTMLElement>('.reel-card__title')?.focus({ preventScroll: true });
  }

  async function collapseCard() {
    const card = activeCard;
    if (!card) return;
    await animateLayoutChange(() => setActive(null));
    card.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'center' });
    openButtonOf(card)?.focus({ preventScroll: true });
  }

  // The distance from one card slot to the next, including the gap between them.
  const cardStep = () => (cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track!.clientWidth);

  function scrollTrack(direction: 1 | -1) {
    track!.scrollBy({ left: direction * cardStep(), behavior: getScrollBehavior() });
  }

  // Moves exactly one card, wrapping from the last card back to the first (and the reverse).
  function stepCard(direction: 1 | -1) {
    const currentIndex = Math.round(track!.scrollLeft / cardStep());
    const targetIndex = (currentIndex + direction + cards.length) % cards.length;
    track!.scrollTo({ left: targetIndex * cardStep(), behavior: getScrollBehavior() });
  }

  function stepOpenCard(direction: 1 | -1) {
    if (!activeCard) return;
    const index = cards.indexOf(activeCard);
    const target = cards[(index + direction + cards.length) % cards.length];
    runCardChange(() => openCard(target));
  }

  initReelGestures({
    track,
    isExpanded: () => activeCard !== null,
    scrollTrack,
    scrollBehavior: getScrollBehavior,
  });

  // Home: close any open card and roll the strip back to the first card, without reloading.
  async function goHome() {
    if (activeCard) await collapseCard();
    track!.scrollTo({ left: 0, behavior: getScrollBehavior() });
  }

  // Listens on the whole page so the top bar arrows can drive the carousel too.
  page.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    if (target.closest('[data-home]')) {
      event.preventDefault();
      runCardChange(goHome);
      return;
    }
    const actionButton = target.closest<HTMLElement>('[data-action]');
    const card = target.closest<HTMLElement>('[data-reel-card]');

    switch (actionButton?.dataset.action) {
      case 'open':
        if (card) runCardChange(() => openCard(card));
        return;
      case 'collapse':
        runCardChange(collapseCard);
        return;
      case 'next': {
        const nextCard = findCard(actionButton.dataset.next);
        if (nextCard) runCardChange(() => openCard(nextCard));
        return;
      }
      case 'go': {
        const targetCard = findCard(actionButton.dataset.target);
        if (targetCard) runCardChange(() => openCard(targetCard));
        return;
      }
      case 'scroll-prev':
        stepCard(-1);
        return;
      case 'scroll-next':
        stepCard(1);
        return;
    }

    // Clicking anywhere on a closed card opens it, except on links inside it or the empty space beside it.
    const isOnCard = target.closest('.reel-card__inner') !== null;
    if (card && isOnCard && card !== activeCard && !target.closest('a')) runCardChange(() => openCard(card));
  });

  // The projector crank asks for the next or previous card.
  document.addEventListener(REEL_STEP_EVENT, (event) => {
    const { direction } = (event as CustomEvent<ReelStepDetail>).detail;
    if (activeCard) {
      stepOpenCard(direction);
      return;
    }
    stepCard(direction);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeCard) {
      runCardChange(collapseCard);
      return;
    }
    if (activeCard || isTypingTarget(document.activeElement)) return;
    if (event.key === 'ArrowRight') stepCard(1);
    if (event.key === 'ArrowLeft') stepCard(-1);
  });
}
