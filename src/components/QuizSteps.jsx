import { useState } from 'react';
import { SelectInput, RadioPill, Chip, QuestionHeader } from './UI';
import {
  HEIGHTS, WAISTS, HIPS, BRANDS, JEAN_SIZES,
  WAIST_FIT_OPTIONS, RISE_OPTIONS, THIGH_OPTIONS, FRUSTRATION_OPTIONS
} from '../data/quizData';

/* ── Q1: Height ── */
export function StepHeight({ answers, setAnswer }) {
  return (
    <div>
      <QuestionHeader
        label="Question 1 of 10"
        title="What's your height?"
        subtitle="Helps us nail your inseam length and overall proportions."
      />
      <SelectInput
        value={answers.height}
        onChange={v => setAnswer('height', v)}
        options={HEIGHTS}
        placeholder="Select your height…"
      />
    </div>
  );
}

/* ── Q2: Weight (optional) ── */
export function StepWeight({ answers, setAnswer, onSkip }) {
  return (
    <div>
      <QuestionHeader
        label="Question 2 of 10"
        title={<>What's your weight? <span style={{ fontSize: 14, color: '#6B6B6B', fontFamily: 'Inter, sans-serif', fontWeight: 400 }}>(Optional)</span></>}
        subtitle="Helps calibrate proportional fit. Completely fine to skip."
      />
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <input
          type="number"
          placeholder="e.g. 140"
          value={answers.weight || ''}
          min={60} max={400}
          onChange={e => setAnswer('weight', e.target.value)}
          style={{
            width: '100%',
            padding: '14px 52px 14px 16px',
            border: `1.5px solid ${answers.weight ? '#1B3A6B' : '#E0D9CF'}`,
            borderRadius: 10, fontSize: 15,
            background: '#FAFAF8', color: '#1A1A1A',
            outline: 'none', transition: 'border-color 0.2s',
          }}
        />
        <span style={{
          position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
          color: '#9A9A9A', fontSize: 13, fontWeight: 500,
        }}>lbs</span>
      </div>
      <div
        onClick={onSkip}
        style={{
          textAlign: 'center', color: '#9A9A9A', fontSize: 13,
          cursor: 'pointer', padding: '10px',
          textDecoration: 'underline', textUnderlineOffset: 3,
        }}
      >
        Skip this question →
      </div>
    </div>
  );
}

/* ── Q3: Waist ── */
export function StepWaist({ answers, setAnswer }) {
  return (
    <div>
      <QuestionHeader
        label="Question 3 of 10"
        title="Waist measurement?"
        subtitle="Measure at the narrowest point — usually just above the belly button."
      />
      <SelectInput
        value={answers.waist}
        onChange={v => setAnswer('waist', v)}
        options={WAISTS}
        placeholder="Select in inches…"
      />
      <MeasureHint text='Measure around your natural waist, not where you wear your jeans.' />
    </div>
  );
}

/* ── Q4: Hip ── */
export function StepHip({ answers, setAnswer }) {
  return (
    <div>
      <QuestionHeader
        label="Question 4 of 10"
        title="Hip measurement?"
        subtitle="At the fullest point. Most fit problems with denim start here."
      />
      <SelectInput
        value={answers.hip}
        onChange={v => setAnswer('hip', v)}
        options={HIPS}
        placeholder="Select in inches…"
      />
      <MeasureHint text='Stand with feet together and measure around the fullest part of your hips.' />
    </div>
  );
}

/* ── Q5: Waist Fit ── */
export function StepWaistFit({ answers, setAnswer }) {
  return (
    <div>
      <QuestionHeader
        label="Question 5 of 10"
        title="How do you like jeans to fit at the waist?"
        subtitle="Same measurements, very different feel."
      />
      {WAIST_FIT_OPTIONS.map(o => (
        <RadioPill
          key={o.val}
          label={o.label}
          desc={o.desc}
          selected={answers.waistFit === o.val}
          onClick={() => setAnswer('waistFit', o.val)}
        />
      ))}
    </div>
  );
}

/* ── Q6: Rise ── */
export function StepRise({ answers, setAnswer }) {
  return (
    <div>
      <QuestionHeader
        label="Question 6 of 10"
        title="Where should the waistband sit?"
        subtitle="This narrows your style recommendation significantly."
      />
      {RISE_OPTIONS.map(o => (
        <RadioPill
          key={o.val}
          label={o.label}
          desc={o.desc}
          selected={answers.rise === o.val}
          onClick={() => setAnswer('rise', o.val)}
        />
      ))}
    </div>
  );
}

/* ── Q7: Thigh ── */
export function StepThigh({ answers, setAnswer }) {
  return (
    <div>
      <QuestionHeader
        label="Question 7 of 10"
        title="How should jeans fit through the thighs?"
        subtitle="The #2 fit complaint after waist. Get this right and everything else follows."
      />
      {THIGH_OPTIONS.map(o => (
        <RadioPill
          key={o.val}
          label={o.label}
          desc={o.desc}
          selected={answers.thigh === o.val}
          onClick={() => setAnswer('thigh', o.val)}
        />
      ))}
    </div>
  );
}

/* ── Q8: Brands ── */
export function StepBrands({ answers, setAnswer }) {
  const selected = answers.brands || [];
  const toggle = (brand) => {
    const next = selected.includes(brand)
      ? selected.filter(b => b !== brand)
      : [...selected, brand];
    setAnswer('brands', next);
  };
  return (
    <div>
      <QuestionHeader
        label="Question 8 of 10"
        title="Which denim brands have you worn?"
        subtitle="Select all that apply. Helps us calibrate against known sizing."
      />
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8
      }}>
        {BRANDS.map(b => (
          <Chip
            key={b}
            label={b}
            selected={selected.includes(b)}
            onClick={() => toggle(b)}
          />
        ))}
      </div>
      {selected.length > 0 && (
        <p style={{ fontSize: 12, color: '#3D5A99', marginTop: 8 }}>
          ✓ {selected.length} brand{selected.length > 1 ? 's' : ''} selected
        </p>
      )}
    </div>
  );
}

/* ── Q9: Brand Sizes ── */
export function StepBrandSizes({ answers, setAnswer }) {
  const brands = answers.brands || [];
  const sizes = answers.brandSizes || {};
  const updateSize = (brand, size) => {
    setAnswer('brandSizes', { ...sizes, [brand]: size });
  };
  return (
    <div>
      <QuestionHeader
        label="Question 9 of 10"
        title="What size in each brand?"
        subtitle="Your actual size is our most accurate calibration data."
      />
      {brands.map(brand => (
        <div key={brand} style={{
          display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12
        }}>
          <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: '#1A1A1A' }}>{brand}</span>
          <div style={{ position: 'relative', width: 160 }}>
            <select
              value={sizes[brand] || ''}
              onChange={e => updateSize(brand, e.target.value)}
              style={{
                width: '100%',
                padding: '10px 32px 10px 12px',
                border: `1.5px solid ${sizes[brand] ? '#1B3A6B' : '#E0D9CF'}`,
                borderRadius: 8, fontSize: 13,
                background: '#FAFAF8', color: sizes[brand] ? '#1A1A1A' : '#9A9A9A',
                appearance: 'none', outline: 'none',
              }}
            >
              <option value="">Select…</option>
              {JEAN_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <span style={{
              position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
              color: '#9A9A9A', pointerEvents: 'none', fontSize: 11,
            }}>▾</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Q10: Frustration ── */
export function StepFrustration({ answers, setAnswer }) {
  return (
    <div>
      <QuestionHeader
        label="Question 10 of 10"
        title="Biggest fit frustration?"
        subtitle="This personalizes how we explain your recommendation."
      />
      {FRUSTRATION_OPTIONS.map(o => (
        <RadioPill
          key={o.val}
          label={o.label}
          desc={o.desc}
          selected={answers.frustration === o.val}
          onClick={() => setAnswer('frustration', o.val)}
        />
      ))}
    </div>
  );
}

/* ── Hint ── */
function MeasureHint({ text }) {
  return (
    <div style={{
      background: '#F0EDE7', borderRadius: 8, padding: '10px 14px',
      fontSize: 12, color: '#6B6B6B', lineHeight: 1.5, marginTop: 4,
    }}>
      💡 {text}
    </div>
  );
}
