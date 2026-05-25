'use client';

import { useCountdown } from '@/hooks/useCountdown';

interface TimerProps {
  duration: number;
  onExpire: () => void;
}

export default function Timer({ duration, onExpire }: TimerProps) {
  const { seconds, percent, isUrgent } = useCountdown(duration, onExpire);

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs mb-1">
        <span
          role="timer"
          aria-live={isUrgent ? 'assertive' : 'off'}
          className={isUrgent ? 'text-red-400 font-bold' : 'text-slate-400'}
        >
          {isUrgent ? '⏰' : '⏱'}{' '}
          <span aria-label={`${seconds} segundos restantes`}>{seconds}s</span>
        </span>
      </div>
      <div className="relative w-full h-1.5">
        <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
          <div
            role="progressbar"
            aria-valuenow={seconds}
            aria-valuemin={0}
            aria-valuemax={duration}
            className={`h-full rounded-full transition-all duration-1000 ${
              isUrgent ? 'bg-red-500' : 'bg-amber-400'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
        {isUrgent && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-red-500 animate-pulse-ring"
          />
        )}
      </div>
    </div>
  );
}
