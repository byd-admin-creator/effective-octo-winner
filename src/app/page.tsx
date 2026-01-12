'use client';

import { useState } from 'react';
import LandingScreen from '@/components/LandingScreen';
import QuestionScreen from '@/components/QuestionScreen';
import InterludeScreen from '@/components/InterludeScreen';
import FinalScreen from '@/components/FinalScreen';
import { questions } from '@/data/questions';

type ViewState = 'landing' | 'quiz' | 'interlude' | 'final';

export default function Home() {
  const [view, setView] = useState<ViewState>('landing');
  const [qIndex, setQIndex] = useState(0);

  const handleStart = () => {
    setView('quiz');
    setQIndex(0);
  };

  const handleAnswer = () => {
    // Logic for next step
    if (qIndex === 3) {
      // After 4th question (index 3), show interlude
      setView('interlude');
    } else if (qIndex === questions.length - 1) {
      // After last question, show final
      setView('final');
    } else {
      // Next question
      setQIndex((prev) => prev + 1);
    }
  };

  const handleInterludeComplete = () => {
    // Resume quiz from next question
    setQIndex((prev) => prev + 1);
    setView('quiz');
  };

  return (
    <main>
      {view === 'landing' && <LandingScreen onStart={handleStart} />}

      {view === 'quiz' && (
        <QuestionScreen
          question={questions[qIndex]}
          onAnswer={handleAnswer}
        />
      )}

      {view === 'interlude' && (
        <InterludeScreen onComplete={handleInterludeComplete} />
      )}

      {view === 'final' && <FinalScreen />}
    </main>
  );
}
