import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo, PrimaryBtn } from './UI';
import {
  StepHeight, StepWeight, StepWaist, StepHip,
  StepWaistFit, StepRise, StepThigh,
  StepBrands, StepBrandSizes, StepFrustration
} from './QuizSteps';
import { TOTAL_STEPS } from '../data/quizData';

const STEP_COMPONENTS = [
  StepHeight, StepWeight, StepWaist, StepHip,
  StepWaistFit, StepRise, StepThigh,
  StepBrands, StepBrandSizes, StepFrustration
];

export default function ManualQuiz({ onComplete, onBack }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const [dir, setDir] = useState(1);

  const setAnswer = (key, val) => {
    setAnswers(prev => ({ ...prev, [key]: val }));
    setError('');
  };

  const validate = () => {
    switch (step) {
      case 0: if (!answers.height) return 'Please select your height.'; break;
      case 1: break; // optional
      case 2: if (!answers.waist) return 'Please select your waist size.'; break;
      case 3: if (!answers.hip) return 'Please select your hip size.'; break;
      case 4: if (!answers.waistFit) return 'Please choose a waist fit preference.'; break;
      case 5: if (!answers.rise) return 'Please choose a rise preference.'; break;
      case 6: if (!answers.thigh) return 'Please choose a thigh fit.'; break;
      case 7:
        if (!answers.brands || answers.brands.length === 0)
          return 'Select at least one brand.';
        break;
      case 8: break; // optional per brand
      case 9: if (!answers.frustration) return 'Please choose one.'; break;
    }
    return '';
  };

  const handleNext = (skip = false) => {
    if (!skip) {
      const err = validate();
      if (err) { setError(err); return; }
    }
    if (step === TOTAL_STEPS - 1) {
      onComplete(answers);
    } else {
      setDir(1);
      setStep(s => s + 1);
      setError('');
    }
  };

  const handleBack = () => {
    if (step === 0) { onBack(); return; }
    setDir(-1);
    setStep(s => s - 1);
    setError('');
  };

  const handleSkip = () => handleNext(true);

  const StepComp = STEP_COMPONENTS[step];
  const progress = ((step) / TOTAL_STEPS) * 100;
  const isLast = step === TOTAL_STEPS - 1;
  // Q9 is skippable if no brands (edge case)
  const skipBrands = step === 8 && (!answers.brands || answers.brands.length === 0);

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      background: '#F5F1EA', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        background: '#0C0C0C', padding: '14px 20px',
        display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0,
      }}>
        <button
          onClick={handleBack}
          style={{
            background: 'none', border: 'none', color: '#666',
            fontSize: 22, cursor: 'pointer', lineHeight: 1,
            padding: '2px 6px', borderRadius: 6,
            transition: 'color 0.15s',
          }}
          onMouseEnter={e => e.target.style.color = '#FAFAF8'}
          onMouseLeave={e => e.target.style.color = '#666'}
        >
          ←
        </button>
        <div style={{ flex: 1 }}><Logo size="md" /></div>
        <span style={{ fontSize: 12, color: '#555' }}>
          {step + 1} / {TOTAL_STEPS}
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: '#1E1E1E', flexShrink: 0 }}>
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{ height: '100%', background: '#C9A84C' }}
        />
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '28px 20px 140px', maxWidth: 480, margin: '0 auto', width: '100%' }}>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <StepComp
              answers={answers}
              setAnswer={setAnswer}
              onSkip={handleSkip}
            />
          </motion.div>
        </AnimatePresence>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ color: '#C62828', fontSize: 13, marginTop: 10 }}
          >
            ⚠ {error}
          </motion.p>
        )}
      </div>

      {/* Footer CTA */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '16px 20px 32px',
        background: 'linear-gradient(to top, #F5F1EA 75%, transparent)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
      }}>
        <div style={{ width: '100%', maxWidth: 440 }}>
          <PrimaryBtn onClick={() => handleNext()}>
            {isLast ? 'See My Fit Profile ✓' : 'Continue →'}
          </PrimaryBtn>
          {step === 1 && (
            <div
              onClick={handleSkip}
              style={{
                textAlign: 'center', marginTop: 10,
                color: '#9A9A9A', fontSize: 13, cursor: 'pointer',
                textDecoration: 'underline', textUnderlineOffset: 3,
              }}
            >
              Skip weight →
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
