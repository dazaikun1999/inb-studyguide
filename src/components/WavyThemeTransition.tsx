import { flushSync } from 'react-dom';

interface ViewTransitionHandle {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionHandle;
};

const WAVE_SAMPLES = 20;

/**
 * Generates a closed clip-path polygon representing a liquid multi-crest sine wave
 * sweeping diagonally from top-right to bottom-left.
 * Always emits the exact same vertex count (WAVE_SAMPLES + 3) so GPU interpolation is seamless.
 */
function buildWavePolygon(
  baseY: number,
  tilt: number,
  amplitude: number,
  phase: number
): string {
  const pts: string[] = ['100% 0%', '0% 0%'];

  for (let i = 0; i <= WAVE_SAMPLES; i++) {
    const t = i / WAVE_SAMPLES; // 0 (left) -> 1 (right)
    const x = (t * 100).toFixed(2);
    // Right side leads slightly ahead of left side for a top-right -> bottom-left sweep
    const diagonalOffset = (1 - t) * -tilt;
    const ripple =
      amplitude > 0
        ? Math.sin(t * Math.PI * 3.5 + phase) * amplitude +
          Math.cos(t * Math.PI * 1.5 - phase * 0.65) * (amplitude * 0.35)
        : 0;
    const y = (baseY + diagonalOffset + ripple).toFixed(2);
    pts.push(`${x}% ${y}%`);
  }

  return `polygon(${pts.join(', ')})`;
}

/**
 * Multi-crest wavy clip-path keyframes across 0%, 25%, 50%, 75%, and 100%.
 */
const WAVE_KEYFRAMES: Keyframe[] = [
  { offset: 0, clipPath: buildWavePolygon(-14, 24, 5.5, 0) },
  { offset: 0.25, clipPath: buildWavePolygon(30, 24, 7.5, 1.5) },
  { offset: 0.5, clipPath: buildWavePolygon(70, 22, 8.0, 3.0) },
  { offset: 0.75, clipPath: buildWavePolygon(108, 20, 6.0, 4.5) },
  { offset: 1, clipPath: buildWavePolygon(104, 0, 0, 6.0) },
];

/**
 * Runs a zero-buffer live wavy theme reveal via the native View Transitions API
 * using flushSync so the new theme renders instantaneously behind the moving wave edge.
 * Falls back cleanly to an instant swap when startViewTransition is unsupported.
 */
export function runWavyThemeTransition(
  nextDark: boolean,
  applyThemeState: () => void,
  onComplete?: () => void
): void {
  const root = document.documentElement;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const doc = document as DocumentWithViewTransition;

  const commitInstant = () => {
    root.classList.add('theme-switching');
    root.classList.toggle('dark', nextDark);
    flushSync(() => {
      applyThemeState();
    });
  };

  if (prefersReduced || typeof doc.startViewTransition !== 'function') {
    commitInstant();
    requestAnimationFrame(() => {
      root.classList.remove('theme-switching');
      onComplete?.();
    });
    return;
  }

  let transition: ViewTransitionHandle;
  try {
    transition = doc.startViewTransition(() => {
      commitInstant();
    });
  } catch {
    commitInstant();
    root.classList.remove('theme-switching');
    onComplete?.();
    return;
  }

  transition.ready
    .then(() => {
      root.animate(WAVE_KEYFRAMES, {
        duration: 650,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)',
        fill: 'both',
      });
    })
    .catch(() => {
      // Transition was skipped or interrupted
    });

  transition.finished
    .catch(() => {
      // Ignore abort errors on rapid toggles
    })
    .finally(() => {
      root.classList.remove('theme-switching');
      onComplete?.();
    });
}
