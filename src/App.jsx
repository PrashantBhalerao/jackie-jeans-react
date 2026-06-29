import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Landing from './components/Landing';
import ManualQuiz from './components/ManualQuiz';
import VoiceOnboarding from './components/VoiceOnboarding';
import Complete from './components/Complete';

const SCREENS = { landing: 'landing', manual: 'manual', voice: 'voice', complete: 'complete' };

export default function App() {
  const [screen, setScreen] = useState(SCREENS.landing);
  const [answers, setAnswers] = useState({});
  const [source, setSource] = useState('manual');

  const handleComplete = (ans, src = 'manual') => {
    setAnswers(ans);
    setSource(src);
    setScreen(SCREENS.complete);
  };

  return (
    <div style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <AnimatePresence mode="wait">
        {screen === SCREENS.landing && (
          <SlideScreen key="landing">
            <Landing
              onManual={() => setScreen(SCREENS.manual)}
              onVoice={() => setScreen(SCREENS.voice)}
            />
          </SlideScreen>
        )}

        {screen === SCREENS.manual && (
          <SlideScreen key="manual">
            <ManualQuiz
              onComplete={(ans) => handleComplete(ans, 'manual')}
              onBack={() => setScreen(SCREENS.landing)}
            />
          </SlideScreen>
        )}

        {screen === SCREENS.voice && (
          <SlideScreen key="voice">
            <VoiceOnboarding
              onComplete={(ans) => handleComplete(ans, 'voice')}
              onBack={() => setScreen(SCREENS.landing)}
            />
          </SlideScreen>
        )}

        {screen === SCREENS.complete && (
          <SlideScreen key="complete">
            <Complete answers={answers} source={source} />
          </SlideScreen>
        )}
      </AnimatePresence>
    </div>
  );
}

function SlideScreen({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      {children}
    </motion.div>
  );
}
