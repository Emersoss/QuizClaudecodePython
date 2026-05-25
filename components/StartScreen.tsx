'use client';

import { memo } from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen = memo(function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-slate-900">
      <div className="max-w-lg w-full">
        <div className="flex justify-center gap-3 mb-6 text-4xl">
          <span>🐍</span>
          <span>🤖</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Quiz: Python &amp; Claude Code
        </h1>

        <p id="start-description" className="text-slate-400 text-base sm:text-lg mb-8">
          Teste seus conhecimentos com 10 perguntas de Verdadeiro ou Falso sobre{' '}
          <span className="text-blue-400 font-medium">Python</span> e{' '}
          <span className="text-amber-400 font-medium">Claude Code</span>.
        </p>

        <div className="grid grid-cols-3 gap-4 mb-8 text-slate-300 text-sm">
          <div className="bg-slate-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-white mb-1">10</div>
            <div>perguntas</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-white mb-1">30s</div>
            <div>por questão</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-white mb-1">V/F</div>
            <div>formato</div>
          </div>
        </div>

        <button
          onClick={onStart}
          autoFocus
          aria-describedby="start-description"
          className="w-full bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-bold text-lg py-4 rounded-xl transition-colors min-h-[56px] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          Iniciar Quiz
        </button>
      </div>
    </div>
  );
});

export default StartScreen;
