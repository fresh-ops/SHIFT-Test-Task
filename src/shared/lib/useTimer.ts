import { useEffect, useState } from "react";

export interface UseTimerReturn {
  seconds: number;
  milliseconds: number;
  done: boolean;
  restart: (time: number) => void;
}

export type Timer = UseTimerReturn;

export const useTimer = (time: number) => {
  const [milliseconds, setMilliseconds] = useState(Math.floor(time));
  const seconds = Math.floor(milliseconds / 1_000);
  const done = milliseconds === 0;
  const restart = (time: number) => setMilliseconds(time);

  useEffect(() => {
    if (milliseconds == 0) return;

    if (milliseconds < 0) {
      setMilliseconds(0);
      return;
    }

    const timeout = setTimeout(() => {
      setMilliseconds(milliseconds - 100);
    }, 100);

    return () => clearTimeout(timeout);
  }, [milliseconds]);

  return {
    seconds,
    milliseconds,
    done,
    restart,
  } as UseTimerReturn;
};
