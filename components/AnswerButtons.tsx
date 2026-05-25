'use client';

interface AnswerButtonsProps {
  onAnswer: (answer: boolean) => void;
  disabled: boolean;
}

export default function AnswerButtons({ onAnswer, disabled }: AnswerButtonsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <button
        onClick={() => onAnswer(true)}
        disabled={disabled}
        className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 active:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-lg py-5 rounded-xl transition-colors min-h-[64px]"
      >
        ✅ Verdadeiro
      </button>
      <button
        onClick={() => onAnswer(false)}
        disabled={disabled}
        className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 active:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-lg py-5 rounded-xl transition-colors min-h-[64px]"
      >
        ❌ Falso
      </button>
    </div>
  );
}
