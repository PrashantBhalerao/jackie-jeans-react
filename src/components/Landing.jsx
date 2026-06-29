import { motion } from 'framer-motion';
import { Logo } from './UI';

export default function Landing({ onManual, onVoice }) {
  return (
    <div style={{
      height: '100%', overflowY: 'auto',
      background: '#0C0C0C',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px',
      textAlign: 'center',
    }}>
      {/* Denim texture accent */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '40%',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(27,58,107,0.18) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 400 }}
      >
        <Logo size="xl" />
        <div style={{
          fontSize: 11, letterSpacing: '3px', textTransform: 'uppercase',
          color: '#555', marginTop: 6, marginBottom: 48,
        }}>
          Smart Fit Onboarding
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(28px, 8vw, 44px)',
            fontWeight: 600, color: '#FAFAF8', lineHeight: 1.2, marginBottom: 14,
          }}
        >
          Jeans that actually fit.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{ fontSize: 15, color: '#888', lineHeight: 1.65, marginBottom: 48, maxWidth: 320, margin: '0 auto 48px' }}
        >
          No more guessing. Answer a few questions and we'll find your perfect pair — guaranteed.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.45 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}
        >
          <FlowCard
            icon="📋"
            iconBg="rgba(27,58,107,0.35)"
            title="Fill Out the Fit Quiz"
            desc="Guided form — takes about 2 minutes"
            onClick={onManual}
            badge="Most Popular"
          />
          <FlowCard
            icon="🎙️"
            iconBg="rgba(201,168,76,0.12)"
            title="Talk to Our Fit Stylist"
            desc="Just speak naturally — AI listens and guides you"
            onClick={onVoice}
            badge="New"
            badgeGold
          />
        </motion.div>

        <p style={{ fontSize: 12, color: '#3A3A3A' }}>
          Both flows take you straight to your perfect pair
        </p>
      </motion.div>
    </div>
  );
}

function FlowCard({ icon, iconBg, title, desc, onClick, badge, badgeGold }) {
  return (
    <motion.div
      whileHover={{ scale: 1.015, borderColor: '#C9A84C' }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{
        background: '#161616',
        border: '1px solid #242424',
        borderRadius: 14,
        padding: '18px 18px',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 16,
        textAlign: 'left',
        transition: 'border-color 0.2s',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        width: 50, height: 50, borderRadius: 12,
        background: iconBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22, flexShrink: 0,
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ color: '#FAFAF8', fontSize: 15, fontWeight: 600, marginBottom: 3 }}>
          {title}
          {badge && (
            <span style={{
              marginLeft: 8, fontSize: 10, fontWeight: 600,
              padding: '2px 7px', borderRadius: 20,
              background: badgeGold ? 'rgba(201,168,76,0.2)' : 'rgba(42,82,152,0.25)',
              color: badgeGold ? '#C9A84C' : '#6A9BD8',
              letterSpacing: '0.5px', textTransform: 'uppercase',
            }}>{badge}</span>
          )}
        </div>
        <div style={{ color: '#666', fontSize: 13 }}>{desc}</div>
      </div>
      <div style={{ color: '#444', fontSize: 18 }}>›</div>
    </motion.div>
  );
}
