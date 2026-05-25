'use client';

import { useReducer, useEffect, useRef, useCallback } from 'react';
import { QuizState, QuizAction } from '@/types/quiz';
import { selectQuestions } from '@/data/questions';
import { saveSession } from '@/lib/supabase';
import StartScreen from '@/components/StartScreen';
import QuizCard from '@/components/QuizCard';
import ResultScreen from '@/components/ResultScreen';

function buildInitialState(): QuizState {
  return {
    questions: [],
    currentIndex: 0,
    score: 0,
    pythonScore: 0,
    claudeCodeScore: 0,
    answers: Array(10).fill(null),
    phase: 'start',
    selectedAnswer: null,
    timeExpired: false,
  };
}

function reducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'START':
      return {
        ...buildInitialState(),
        questions: action.questions,
        phase: 'question',
      };

    case 'ANSWER': {
      const question = state.questions[state.currentIndex];
      const correct = action.answer === question.answer;
      const newAnswers = [...state.answers];
      newAnswers[state.currentIndex] = action.answer;
      return {
        ...state,
        selectedAnswer: action.answer,
        answers: newAnswers,
        score: correct ? state.score + 1 : state.score,
        pythonScore:
          question.category === 'python' && correct
            ? state.pythonScore + 1
            : state.pythonScore,
        claudeCodeScore:
          question.category === 'claude-code' && correct
            ? state.claudeCodeScore + 1
            : state.claudeCodeScore,
        phase: 'feedback',
        timeExpired: false,
      };
    }

    case 'EXPIRE': {
      const newAnswers = [...state.answers];
      newAnswers[state.currentIndex] = null;
      return {
        ...state,
        selectedAnswer: null,
        answers: newAnswers,
        phase: 'feedback',
        timeExpired: true,
      };
    }

    case 'NEXT': {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.questions.length) {
        return { ...state, phase: 'result' };
      }
      return {
        ...state,
        currentIndex: nextIndex,
        selectedAnswer: null,
        timeExpired: false,
        phase: 'question',
      };
    }

    case 'RESTART':
      return {
        ...buildInitialState(),
        questions: action.questions,
        phase: 'question',
      };

    default:
      return state;
  }
}

export default function Home() {
  const [state, dispatch] = useReducer(reducer, buildInitialState());
  const sessionSaved = useRef(false);

  useEffect(() => {
    if (state.phase === 'result' && !sessionSaved.current) {
      sessionSaved.current = true;
      saveSession(state.score, state.pythonScore, state.claudeCodeScore);
    }
  }, [state.phase, state.score, state.pythonScore, state.claudeCodeScore]);

  const handleStart = useCallback(
    () => dispatch({ type: 'START', questions: selectQuestions() }),
    [],
  );
  const handleAnswer = useCallback(
    (answer: boolean) => dispatch({ type: 'ANSWER', answer }),
    [],
  );
  const handleExpire = useCallback(() => dispatch({ type: 'EXPIRE' }), []);
  const handleNext = useCallback(() => dispatch({ type: 'NEXT' }), []);
  const handleRestart = useCallback(() => {
    sessionSaved.current = false;
    dispatch({ type: 'RESTART', questions: selectQuestions() });
  }, []);

  if (state.phase === 'start') {
    return <StartScreen onStart={handleStart} />;
  }

  if (state.phase === 'result') {
    return (
      <ResultScreen
        score={state.score}
        pythonScore={state.pythonScore}
        claudeCodeScore={state.claudeCodeScore}
        onRestart={handleRestart}
      />
    );
  }

  const question = state.questions[state.currentIndex];

  return (
    <QuizCard
      key={state.currentIndex}
      question={question}
      currentIndex={state.currentIndex + 1}
      total={state.questions.length}
      phase={state.phase as 'question' | 'feedback'}
      selectedAnswer={state.selectedAnswer}
      timeExpired={state.timeExpired}
      onAnswer={handleAnswer}
      onExpire={handleExpire}
      onNext={handleNext}
    />
  );
}
