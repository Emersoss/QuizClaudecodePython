'use client';

import { useEffect, useRef, useState } from 'react';

export function useCountdown(
  duration: number,
  onExpire: () => void,
): { seconds: number; percent: number; isUrgent: boolean } {
  const [seconds, setSeconds] = useState(duration);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    setSeconds(duration);
    const interval = setInterval(() => {
      setSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [duration]);

  useEffect(() => {
    if (seconds === 0) onExpireRef.current();
  }, [seconds]);

  return {
    seconds,
    percent: (seconds / duration) * 100,
    isUrgent: seconds <= 10,
  };
}
