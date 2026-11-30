// The projector's crank rolls the film. One full clockwise turn shows the next card,
// one full anticlockwise turn the previous one. A click or Enter gives it one automatic turn.

export const REEL_STEP_EVENT = 'reel:step';
export type ReelStepDetail = { direction: 1 | -1 };

// Asks the projector to spin its reels up, as if a reel was just loaded to play.
export const PROJECTOR_ROLL_EVENT = 'projector:roll';

export function requestProjectorRoll() {
  document.dispatchEvent(new CustomEvent(PROJECTOR_ROLL_EVENT));
}

const FULL_TURN_DEG = 360;
const CLICK_TOLERANCE_DEG = 15;
const AUTO_TURN_MS = 500;
const CRANKING_LINGER_MS = 600;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Wraps an angle difference into (-180, 180] so crossing the ±180° line doesn't count as a jump.
function normalizeDelta(delta: number) {
  if (delta > 180) return delta - FULL_TURN_DEG;
  if (delta <= -180) return delta + FULL_TURN_DEG;
  return delta;
}

function requestReelStep(direction: 1 | -1) {
  document.dispatchEvent(new CustomEvent<ReelStepDetail>(REEL_STEP_EVENT, { detail: { direction } }));
}

export function initCrank() {
  const projector = document.querySelector<HTMLElement>('[data-projector]');
  const crank = projector?.querySelector<HTMLButtonElement>('[data-crank]');
  if (!projector || !crank) return;

  let crankAngle = 0;
  let isAutoTurning = false;
  let lingerTimer = 0;
  let drag: { lastPointerAngle: number; turnedSinceStep: number; totalTurned: number } | null = null;

  const setCrankAngle = (angle: number) => {
    crankAngle = angle;
    projector.style.setProperty('--crank-angle', `${angle}deg`);
  };

  const setCranking = (isCranking: boolean) => {
    clearTimeout(lingerTimer);
    if (isCranking) {
      projector.classList.add('is-cranking');
      return;
    }
    lingerTimer = window.setTimeout(() => projector.classList.remove('is-cranking'), CRANKING_LINGER_MS);
  };

  const pointerAngle = (event: PointerEvent) => {
    const rect = crank.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return (Math.atan2(event.clientY - centerY, event.clientX - centerX) * 180) / Math.PI;
  };

  function autoTurn() {
    if (isAutoTurning) return;
    requestReelStep(1);
    if (prefersReducedMotion()) {
      setCrankAngle(crankAngle + FULL_TURN_DEG);
      return;
    }
    isAutoTurning = true;
    setCranking(true);
    const startAngle = crankAngle;
    const startTime = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / AUTO_TURN_MS, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCrankAngle(startAngle + FULL_TURN_DEG * eased);
      if (progress < 1) {
        requestAnimationFrame(animate);
        return;
      }
      isAutoTurning = false;
      setCranking(false);
    };
    requestAnimationFrame(animate);
  }

  crank.addEventListener('pointerdown', (event) => {
    if (isAutoTurning) return;
    try {
      crank.setPointerCapture(event.pointerId);
    } catch {
      // Capture only keeps the drag alive outside the crank; turning still works without it.
    }
    drag = { lastPointerAngle: pointerAngle(event), turnedSinceStep: 0, totalTurned: 0 };
    setCranking(true);
  });

  crank.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const currentAngle = pointerAngle(event);
    const delta = normalizeDelta(currentAngle - drag.lastPointerAngle);
    drag.lastPointerAngle = currentAngle;
    drag.turnedSinceStep += delta;
    drag.totalTurned += Math.abs(delta);
    setCrankAngle(crankAngle + delta);

    if (drag.turnedSinceStep >= FULL_TURN_DEG) {
      drag.turnedSinceStep -= FULL_TURN_DEG;
      requestReelStep(1);
    } else if (drag.turnedSinceStep <= -FULL_TURN_DEG) {
      drag.turnedSinceStep += FULL_TURN_DEG;
      requestReelStep(-1);
    }
  });

  const endDrag = () => {
    if (!drag) return;
    const wasClick = drag.totalTurned < CLICK_TOLERANCE_DEG;
    drag = null;
    setCranking(false);
    if (wasClick) autoTurn();
  };

  // Restarting the class (with a reflow in between) replays the spin-up even if it is already running.
  document.addEventListener(PROJECTOR_ROLL_EVENT, () => {
    projector.classList.remove('is-rolling');
    void projector.getBoundingClientRect();
    projector.classList.add('is-rolling');
  });

  crank.addEventListener('pointerup', endDrag);
  crank.addEventListener('pointercancel', endDrag);

  // Pointer clicks are handled on pointerup; a click with no pointer (detail 0) comes from Enter or Space.
  crank.addEventListener('click', (event) => {
    if (event.detail === 0) autoTurn();
  });
}
