'use client';

import { useEffect, useRef, useState } from 'react';

interface TimerProps {
  duration: number;
  onExpire: () => void;
}

export default function Timer({ duration, onExpire }: TimerProps) {
  const [seconds, setSeconds] = useState(duration);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    setSeconds(duration);
    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onExpireRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [duration]);

  const percent = (seconds / duration) * 100;
  const isUrgent = seconds <= 10;

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs mb-1">
        <span className={isUrgent ? 'text-red-400 font-bold' : 'text-slate-400'}>
          {isUrgent ? '⏰' : '⏱'} {seconds}s
        </span>
      </div>
      <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${
            isUrgent ? 'bg-red-500' : 'bg-amber-400'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
