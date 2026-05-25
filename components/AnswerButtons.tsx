'use client';

import { memo, useCallback, useRef } from 'react';

interface AnswerButtonsProps {
  onAnswer: (answer: boolean) => void;
  disabled: boolean;
}

const AnswerButtons = memo(function AnswerButtons({ onAnswer, disabled }: AnswerButtonsProps) {
  const trueRef = useRef<HTMLButtonElement>(null);
  const falseRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const focused = document.activeElement;
      if (focused === trueRef.current) falseRef.current?.focus();
      else trueRef.current?.focus();
    }
  }, []);

  const btnBase =
    'flex items-center justify-center gap-2 text-white font-bold text-lg py-5 rounded-xl transition-colors min-h-[64px] disabled:opacity-40 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900';

  return (
    <div className="grid grid-cols-2 gap-4" onKeyDown={handleKeyDown}>
      <button
        ref={trueRef}
        onClick={() => onAnswer(true)}
        disabled={disabled}
        aria-label="Verdadeiro"
        className={`${btnBase} bg-green-600 hover:bg-green-500 active:bg-green-700`}
      >
        ✅ Verdadeiro
      </button>
      <button
        ref={falseRef}
        onClick={() => onAnswer(false)}
        disabled={disabled}
        aria-label="Falso"
        className={`${btnBase} bg-red-600 hover:bg-red-500 active:bg-red-700`}
      >
        ❌ Falso
      </button>
    </div>
  );
});

export default AnswerButtons;
