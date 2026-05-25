'use client';

import { Category, Question } from '@/types/quiz';
import ProgressBar from './ProgressBar';
import Timer from './Timer';
import AnswerButtons from './AnswerButtons';
import FeedbackPanel from './FeedbackPanel';

interface QuizCardProps {
  question: Question;
  currentIndex: number;
  total: number;
  phase: 'question' | 'feedback';
  selectedAnswer: boolean | null;
  timeExpired: boolean;
  onAnswer: (answer: boolean) => void;
  onExpire: () => void;
  onNext: () => void;
}

const categoryLabel: Record<Category, string> = {
  python: '🐍 Python',
  'claude-code': '🤖 Claude Code',
};

export default function QuizCard({
  question,
  currentIndex,
  total,
  phase,
  selectedAnswer,
  timeExpired,
  onAnswer,
  onExpire,
  onNext,
}: QuizCardProps) {
  const isCorrect =
    selectedAnswer !== null ? selectedAnswer === question.answer : false;
  const isLast = currentIndex === total;

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 px-4 py-6">
      <div className="max-w-lg w-full mx-auto flex flex-col gap-5">
        <ProgressBar current={currentIndex} total={total} />

        {phase === 'question' && (
          <Timer key={currentIndex} duration={30} onExpire={onExpire} />
        )}

        <div className="inline-flex">
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-700 text-slate-300">
            {categoryLabel[question.category]}
          </span>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 animate-fade-slide-in">
          <p className="text-white text-lg sm:text-xl font-medium leading-relaxed">
            {question.statement}
          </p>
        </div>

        {phase === 'question' ? (
          <AnswerButtons onAnswer={onAnswer} disabled={false} />
        ) : (
          <FeedbackPanel
            correct={isCorrect}
            timeExpired={timeExpired}
            explanation={question.explanation}
            onNext={onNext}
            isLast={isLast}
          />
        )}
      </div>
    </div>
  );
}
