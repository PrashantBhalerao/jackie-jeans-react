import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Logo, PrimaryBtn } from './UI';

const STORE_URL = 'https://jackie-jeans.vercel.app/';

const LABEL_MAP = {
  height: 'Height',
  weight: 'Weight',
  waist: 'Waist',
  hip: 'Hips',
  waistFit: 'Waist Fit',
  rise: 'Rise',
  thigh: 'Thigh Fit',
  brands: 'Brands Worn',
  frustration: 'Main Frustration',
};

function fmt(key, val) {
  if (!val || val === null) return 'Skipped';
  if (key === 'weight') return val + ' lbs';
  if (key === 'brands') {
    const arr = Array.isArray(val) ? val : [];
    return arr.slice(0, 3).join(', ') + (arr.length > 3 ? ` +${arr.length - 3} more` : '');
  }
  if (key === 'waistFit' || key === 'frustration') {
    return String(val).replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  if (key === 'rise') return val.charAt(0).toUpperCase() + val.slice(1) + ' Rise';
  if (key === 'thigh') return val.charAt(0).toUpperCase() + val.slice(1);
  return String(val);
}

export default function Complete({ answers, source }) {
  const [countdown, setCountdown] = useState(6);

  useEffect(() => {
    const t = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { clearInterval(t); goToStore(); return 0; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const goToStore = () => {
    const params = new URLSearchParams({
      height: answers.height || '',
      waist: answers.waist || '',
      hip: answers.hip || '',
      waistFit: answers.waistFit || '',
      rise: answers.rise || '',
      thigh: answers.thigh || '',
      frustration: answers.frustration || '',
      source: source || 'fit-quiz',
    });
    window.location.href = STORE_URL + '?' + params.toString();
  };

  const summaryKeys = ['height', 'weight', 'waist', 'hip', 'waistFit', 'rise', 'thigh', 'brands', 'frustration'];

  return (
    <div style={{
      height: '100%', overflowY: 'auto',
      background: '#0C0C0C',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px',
      textAlign: 'center',
    }}>
      {/* Gold radial */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: 'radial-gradient(ellipse at 50% 30%, rgba(201,168,76,0.07) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 400 }}
      >
        {/* Check icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 20 }}
          style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'rgba(201,168,76,0.12)',
            border: '1.5px solid rgba(201,168,76,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, margin: '0 auto 24px',
          }}
        >
          ✅
        </motion.div>

        <Logo size="lg" />

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(22px, 6vw, 30px)',
            fontWeight: 600, color: '#FAFAF8',
            marginTop: 16, marginBottom: 10,
          }}
        >
          Your Fit Profile is Ready
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ fontSize: 14, color: '#888', lineHeight: 1.6, marginBottom: 28 }}
        >
          We have everything we need to find your perfect pair of Jackie Jeans.
        </motion.p>

        {/* Summary card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{
            background: '#161616', border: '1px solid #242424',
            borderRadius: 14, padding: '20px', marginBottom: 24, textAlign: 'left',
          }}
        >
          <div style={{
            fontSize: 10, letterSpacing: '2.5px', textTransform: 'uppercase',
            color: '#C9A84C', marginBottom: 14, fontWeight: 600,
          }}>
            Fit Profile Summary
          </div>
          {summaryKeys.map((key, i) => {
            const val = answers[key];
            const display = fmt(key, val);
            return (
              <div key={key} style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '8px 0',
                borderBottom: i < summaryKeys.length - 1 ? '1px solid #1E1E1E' : 'none',
                fontSize: 13,
              }}>
                <span style={{ color: '#555' }}>{LABEL_MAP[key]}</span>
                <span style={{
                  color: display === 'Skipped' ? '#3A3A3A' : '#FAFAF8',
                  fontWeight: 500, textAlign: 'right', maxWidth: '55%',
                  fontStyle: display === 'Skipped' ? 'italic' : 'normal',
                }}>{display}</span>
              </div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
          <PrimaryBtn gold onClick={goToStore}>
            Shop My Perfect Fit →
          </PrimaryBtn>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ fontSize: 12, color: '#333', marginTop: 14 }}
        >
          Redirecting in <span style={{ color: '#C9A84C', fontWeight: 600 }}>{countdown}s</span>…
        </motion.p>
      </motion.div>
    </div>
  );
}
