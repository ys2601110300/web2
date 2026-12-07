import { useEffect, useState } from 'react';

const SCREEN_TIMES = {
  standard: 20 * 60 * 1000,
  demo: 20 * 1000,
};
const REST_TIME = 20 * 1000;

function readyTimer(mode, completedRestCount) {
  return {
    mode,
    phase: 'screen',
    leftMs: SCREEN_TIMES[mode],
    countdown: null,
    completedRestCount,
    notice: null,
  };
}

function useCareTimer() {
  const [timer, setTimer] = useState(readyTimer('standard', 0));
  const { mode, phase, leftMs, countdown, completedRestCount, notice } = timer;

  useEffect(() => {
    if (countdown === null) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const nextLeft = countdown.endsAt - now;
      if (nextLeft <= 0) clearInterval(interval);

      setTimer((current) => {
        // Only the active countdown can update the timer or record a completion.
        if (current.countdown !== countdown) return current;

        if (nextLeft > 0) {
          return { ...current, leftMs: nextLeft };
        }

        if (current.phase === 'screen') {
          return {
            ...current,
            phase: 'rest',
            leftMs: REST_TIME,
            countdown: { endsAt: now + REST_TIME },
            notice: 'rest-started',
          };
        }

        const nextCount = current.completedRestCount + (current.mode === 'standard' ? 1 : 0);
        return { ...readyTimer(current.mode, nextCount), notice: 'rest-finished' };
      });
    }, 250);

    return () => clearInterval(interval);
  }, [countdown]);

  function toggleTimer() {
    const now = Date.now();
    setTimer((current) => {
      if (current.countdown === null) {
        return {
          ...current,
          countdown: { endsAt: now + current.leftMs },
          notice: null,
        };
      }

      const nextLeft = current.countdown.endsAt - now;
      if (nextLeft <= 0) return current;

      return { ...current, leftMs: nextLeft, countdown: null };
    });
  }

  function dismissNotice() {
    setTimer((current) => {
      if (current.notice !== notice) return current;
      return { ...current, notice: null };
    });
  }

  function startNextScreen() {
    const now = Date.now();
    setTimer((current) => {
      if (current.notice !== 'rest-finished') return current;
      return {
        ...readyTimer('standard', current.completedRestCount),
        countdown: { endsAt: now + SCREEN_TIMES.standard },
      };
    });
  }

  function resetTimer() {
    setTimer((current) => readyTimer(current.mode, current.completedRestCount));
  }

  function changeMode(nextMode) {
    setTimer((current) => readyTimer(nextMode, current.completedRestCount));
  }

  const canChooseMode = phase === 'screen' && countdown === null && leftMs === SCREEN_TIMES[mode];
  let toggleLabel = '시작';
  if (countdown !== null) {
    toggleLabel = '일시정지';
  } else if (!canChooseMode) {
    toggleLabel = '계속';
  }

  return {
    mode, phase, leftMs, canChooseMode, toggleLabel, completedRestCount, notice,
    toggleTimer, resetTimer, changeMode, dismissNotice, startNextScreen,
  };
}

export default useCareTimer;
