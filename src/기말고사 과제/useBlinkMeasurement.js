import { useEffect, useState } from 'react';

const MEASUREMENT_SECONDS = 60;
const HISTORY_LIMIT = 3;
const READY_MEASUREMENT = {
  count: 0,
  secondsLeft: MEASUREMENT_SECONDS,
  status: 'ready',
  measurementId: 0,
  history: [],
};

function useBlinkMeasurement() {
  const [measurement, setMeasurement] = useState(READY_MEASUREMENT);
  const { count, secondsLeft, status, measurementId, history } = measurement;

  useEffect(() => {
    if (status !== 'running') return;

    const interval = setInterval(() => {
      setMeasurement((current) => {
        if (current.status !== 'running' || current.measurementId !== measurementId) return current;

        const nextSeconds = current.secondsLeft - 1;
        const finished = nextSeconds === 0;
        let nextHistory = current.history;
        if (finished) {
          const result = { id: measurementId, count: current.count };
          nextHistory = [result, ...current.history].filter((entry, index) => index < HISTORY_LIMIT);
        }

        return {
          count: current.count,
          secondsLeft: nextSeconds,
          status: finished ? 'finished' : 'running',
          measurementId,
          history: nextHistory,
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [status, measurementId]);

  function recordBlink() {
    setMeasurement((current) => {
      if (current.status === 'finished') return current;

      return {
        count: current.count + 1,
        secondsLeft: current.secondsLeft,
        status: current.status,
        measurementId: current.measurementId,
        history: current.history,
      };
    });
  }

  function startMeasurement() {
    setMeasurement((current) => {
      if (current.status === 'running') return current;

      return {
        count: 0,
        secondsLeft: MEASUREMENT_SECONDS,
        status: 'running',
        measurementId: current.measurementId + 1,
        history: current.history,
      };
    });
  }

  return { count, secondsLeft, status, history, recordBlink, startMeasurement };
}

export default useBlinkMeasurement;
