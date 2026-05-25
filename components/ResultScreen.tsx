'use client';

import { memo, useEffect, useState } from 'react';
import { QUIZ_TOTAL } from '@/types/quiz';

interface ResultScreenProps {
  score: number;
  pythonScore: number;
  claudeCodeScore: number;
  onRestart: () => void;
}

function getMessage(score: number): string {
  if (score <= 4) return 'Continue praticando! Você está no caminho certo. 💪';
  if (score <= 7) return 'Bom trabalho! Você já domina o básico. 🎯';
  return 'Excelente! Você é um(a) expert iniciante! 🚀';
}

const ResultScreen = memo(function ResultScreen({
  score,
  pythonScore,
  claudeCodeScore,
  onRestart,
}: ResultScreenProps) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    if (score === 0) return;
    const id = setInterval(() => {
      setDisplayScore((prev) => Math.min(prev + 1, score));
    }, 150);
    return () => clearInterval(id);
  }, [score]);

  const percent = (displayScore / QUIZ_TOTAL) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-slate-900">
      <div className="max-w-lg w-full text-center animate-fade-slide-in">
        <h2 className="text-2xl font-bold text-white mb-2">Quiz concluído!</h2>

        <div className="text-6xl font-bold text-white my-6">
          {displayScore}
          <span className="text-slate-400 text-3xl">/10</span>
        </div>

        <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-700"
            style={{ width: `${percent}%` }}
          />
        </div>

        <p className="text-slate-300 text-lg mb-8">{getMessage(score)}</p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-800 rounded-xl p-4">
            <div className="text-sm text-slate-400 mb-1">🐍 Python</div>
            <div className="text-2xl font-bold text-white">
              {pythonScore}
              <span className="text-slate-500 text-base">/5</span>
            </div>
          </div>
          <div className="bg-slate-800 rounded-xl p-4">
            <div className="text-sm text-slate-400 mb-1">🤖 Claude Code</div>
            <div className="text-2xl font-bold text-white">
              {claudeCodeScore}
              <span className="text-slate-500 text-base">/5</span>
            </div>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-bold text-lg py-4 rounded-xl transition-colors min-h-[56px] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          Jogar Novamente
        </button>
      </div>
    </div>
  );
});

export default ResultScreen;
