// Mouse wheels only scroll vertically and mice can't swipe, so these make the carousel move for mouse users too.
// Touch screens and trackpads already scroll it sideways natively.

const WHEEL_COOLDOWN_MS = 450;
const MIN_WHEEL_DELTA = 4;
const DRAG_THRESHOLD_PX = 6;

interface ReelGestureOptions {
  track: HTMLElement;
  isExpanded: () => boolean;
  scrollTrack: (direction: 1 | -1) => void;
  scrollBehavior: () => ScrollBehavior;
}

function canScrollVertically(element: Element, deltaY: number) {
  if (deltaY > 0) return element.scrollTop + element.clientHeight < element.scrollHeight - 1;
  return element.scrollTop > 0;
}

function snapToNearestCard(track: HTMLElement, behavior: ScrollBehavior) {
  const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
  const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-reel-card]'));
  const nearest = cards.reduce<{ card: HTMLElement | null; distance: number }>(
    (closest, card) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - trackCenter);
      return distance < closest.distance ? { card, distance } : closest;
    },
    { card: null, distance: Number.POSITIVE_INFINITY },
  );
  nearest.card?.scrollIntoView({ behavior, block: 'nearest', inline: 'center' });
}

// One wheel gesture moves one card; a card whose own content can still scroll keeps the wheel.
function enableWheelPaging({ track, isExpanded, scrollTrack }: ReelGestureOptions) {
  let lockedUntil = 0;

  track.addEventListener(
    'wheel',
    (event) => {
      if (isExpanded() || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const cardContent = (event.target as Element).closest('.reel-card__inner');
      if (cardContent && canScrollVertically(cardContent, event.deltaY)) return;

      event.preventDefault();
      const now = performance.now();
      const isSameGesture = now < lockedUntil;
      lockedUntil = now + WHEEL_COOLDOWN_MS;
      if (isSameGesture || Math.abs(event.deltaY) < MIN_WHEEL_DELTA) return;
      scrollTrack(event.deltaY > 0 ? 1 : -1);
    },
    { passive: false },
  );
}

function enableMouseDrag({ track, isExpanded, scrollBehavior }: ReelGestureOptions) {
  let drag: { startX: number; startScroll: number; hasMoved: boolean } | null = null;
  let shouldSuppressClick = false;

  track.addEventListener('pointerdown', (event) => {
    const isPrimaryMouse = event.pointerType === 'mouse' && event.button === 0;
    if (!isPrimaryMouse || isExpanded() || (event.target as Element).closest('a, button')) return;
    drag = { startX: event.clientX, startScroll: track.scrollLeft, hasMoved: false };
  });

  window.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const distance = event.clientX - drag.startX;
    if (!drag.hasMoved && Math.abs(distance) < DRAG_THRESHOLD_PX) return;
    if (!drag.hasMoved) {
      drag.hasMoved = true;
      track.classList.add('is-dragging');
    }
    track.scrollLeft = drag.startScroll - distance;
  });

  window.addEventListener('pointerup', () => {
    if (!drag) return;
    const wasDragged = drag.hasMoved;
    drag = null;
    if (!wasDragged) return;
    // The browser fires the drag's click (if any) before timers run, so the flag only ever covers that one click.
    shouldSuppressClick = true;
    setTimeout(() => {
      shouldSuppressClick = false;
    }, 0);
    track.classList.remove('is-dragging');
    snapToNearestCard(track, scrollBehavior());
  });

  // A drag ends with a click on the card underneath; swallow it so the card doesn't open.
  track.addEventListener(
    'click',
    (event) => {
      if (!shouldSuppressClick) return;
      shouldSuppressClick = false;
      event.stopPropagation();
      event.preventDefault();
    },
    true,
  );
}

export function initReelGestures(options: ReelGestureOptions) {
  enableWheelPaging(options);
  enableMouseDrag(options);
}
