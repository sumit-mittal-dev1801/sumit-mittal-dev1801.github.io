import { initReelGestures } from './reel-gestures';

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

  function scrollTrack(direction: 1 | -1) {
    const cardWidth = cards[0]?.getBoundingClientRect().width ?? track!.clientWidth;
    track!.scrollBy({ left: direction * cardWidth, behavior: getScrollBehavior() });
  }

  initReelGestures({
    track,
    isExpanded: () => activeCard !== null,
    scrollTrack,
    scrollBehavior: getScrollBehavior,
  });

  // Listens on the whole page so the top bar arrows can drive the carousel too.
  page.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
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
        scrollTrack(-1);
        return;
      case 'scroll-next':
        scrollTrack(1);
        return;
    }

    // Clicking anywhere on a closed card opens it, except on links inside it.
    if (card && card !== activeCard && !target.closest('a')) runCardChange(() => openCard(card));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeCard) {
      runCardChange(collapseCard);
      return;
    }
    if (activeCard || isTypingTarget(document.activeElement)) return;
    if (event.key === 'ArrowRight') scrollTrack(1);
    if (event.key === 'ArrowLeft') scrollTrack(-1);
  });
}
