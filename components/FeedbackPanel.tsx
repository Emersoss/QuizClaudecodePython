'use client';

interface FeedbackPanelProps {
  correct: boolean;
  timeExpired: boolean;
  explanation: string;
  onNext: () => void;
  isLast: boolean;
}

export default function FeedbackPanel({
  correct,
  timeExpired,
  explanation,
  onNext,
  isLast,
}: FeedbackPanelProps) {
  return (
    <div
      className={`rounded-xl p-5 border-2 ${
        correct
          ? 'bg-green-900/40 border-green-500'
          : 'bg-red-900/40 border-red-500'
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{correct ? '✅' : '❌'}</span>
        <span className={`font-bold text-lg ${correct ? 'text-green-400' : 'text-red-400'}`}>
          {timeExpired ? 'Tempo esgotado!' : correct ? 'Correto!' : 'Errado!'}
        </span>
      </div>
      <p className="text-slate-300 text-sm leading-relaxed mb-5">{explanation}</p>
      <button
        onClick={onNext}
        className="w-full bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors min-h-[48px]"
      >
        {isLast ? 'Ver Resultado' : 'Próxima Pergunta'}
      </button>
    </div>
  );
}
