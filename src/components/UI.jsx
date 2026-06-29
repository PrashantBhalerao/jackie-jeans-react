import { motion } from 'framer-motion';

/* ── Logo ── */
export function Logo({ size = 'md', light = true }) {
  const sizes = { sm: '16px', md: '20px', lg: '32px', xl: '40px' };
  return (
    <span style={{
      fontFamily: "'Playfair Display', serif",
      fontSize: sizes[size],
      fontWeight: 700,
      color: light ? '#FAFAF8' : '#1A1A1A',
      letterSpacing: '-0.3px',
    }}>
      Jackie <span style={{ color: '#C9A84C' }}>Jeans</span>
    </span>
  );
}

/* ── Primary Button ── */
export function PrimaryBtn({ children, onClick, disabled, gold, style }) {
  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      whileHover={{ scale: disabled ? 1 : 1.01 }}
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%',
        padding: '16px',
        background: disabled ? '#2A2A2A' : gold ? '#C9A84C' : '#1B3A6B',
        color: disabled ? '#555' : gold ? '#0C0C0C' : '#FAFAF8',
        border: 'none',
        borderRadius: '12px',
        fontSize: '16px',
        fontWeight: 600,
        letterSpacing: '0.2px',
        transition: 'background 0.2s',
        ...style,
      }}
    >
      {children}
    </motion.button>
  );
}

/* ── Radio Pill ── */
export function RadioPill({ label, desc, selected, onClick }) {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        padding: '14px 16px',
        border: `1.5px solid ${selected ? '#1B3A6B' : '#E0D9CF'}`,
        borderRadius: '10px',
        background: selected ? '#EEF3FB' : '#FAFAF8',
        cursor: 'pointer',
        transition: 'all 0.15s',
        marginBottom: '10px',
      }}
    >
      <div style={{
        width: 20, height: 20,
        borderRadius: '50%',
        border: `2px solid ${selected ? '#1B3A6B' : '#C8C0B4'}`,
        background: selected ? '#1B3A6B' : 'transparent',
        flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.15s',
      }}>
        {selected && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'white' }} />}
      </div>
      <div>
        <div style={{ fontSize: 15, fontWeight: 500, color: '#1A1A1A' }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: '#6B6B6B', marginTop: 2 }}>{desc}</div>}
      </div>
    </motion.div>
  );
}

/* ── Chip (multi-select) ── */
export function Chip({ label, selected, onClick }) {
  return (
    <motion.div
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      style={{
        padding: '11px 10px',
        border: `1.5px solid ${selected ? '#1B3A6B' : '#E0D9CF'}`,
        borderRadius: '8px',
        background: selected ? '#EEF3FB' : '#FAFAF8',
        cursor: 'pointer',
        fontSize: '13px',
        textAlign: 'center',
        fontWeight: selected ? 600 : 400,
        color: selected ? '#1B3A6B' : '#1A1A1A',
        transition: 'all 0.15s',
        userSelect: 'none',
      }}
    >
      {label}
    </motion.div>
  );
}

/* ── Select Dropdown ── */
export function SelectInput({ value, onChange, options, placeholder }) {
  return (
    <div style={{ position: 'relative', marginBottom: 12 }}>
      <select
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '14px 40px 14px 16px',
          border: `1.5px solid ${value ? '#1B3A6B' : '#E0D9CF'}`,
          borderRadius: '10px',
          fontSize: 15,
          background: '#FAFAF8',
          color: value ? '#1A1A1A' : '#9A9A9A',
          appearance: 'none',
          outline: 'none',
          transition: 'border-color 0.2s',
        }}
      >
        <option value="">{placeholder || 'Select…'}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <span style={{
        position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
        color: '#9A9A9A', pointerEvents: 'none', fontSize: 13,
      }}>▾</span>
    </div>
  );
}

/* ── Question Header ── */
export function QuestionHeader({ step, total, label, title, subtitle }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{
        fontSize: 11, fontWeight: 600, letterSpacing: '2.5px',
        textTransform: 'uppercase', color: '#3D5A99', marginBottom: 10,
      }}>
        {label}
      </div>
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(20px, 5vw, 26px)',
        fontWeight: 600, color: '#1A1A1A', lineHeight: 1.25, marginBottom: 8,
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{ fontSize: 13, color: '#6B6B6B', lineHeight: 1.5 }}>{subtitle}</p>
      )}
    </div>
  );
}

/* ── Page transition wrapper ── */
export function PageAnim({ children, key: k }) {
  return (
    <motion.div
      key={k}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      style={{ height: '100%' }}
    >
      {children}
    </motion.div>
  );
}

/* ── Chat Bubble ── */
export function ChatBubble({ type, text }) {
  const isAI = type === 'ai';
  const isSystem = type === 'system';
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        alignSelf: isSystem ? 'center' : isAI ? 'flex-start' : 'flex-end',
        maxWidth: isSystem ? '100%' : '85%',
        padding: isSystem ? '4px 0' : '12px 16px',
        borderRadius: isAI ? '16px 16px 16px 4px' : isSystem ? 0 : '16px 16px 4px 16px',
        background: isSystem ? 'transparent' : isAI ? '#1E1E1E' : '#1B3A6B',
        color: isSystem ? '#444' : '#FAFAF8',
        fontSize: isSystem ? 12 : 15,
        lineHeight: 1.5,
        border: isAI ? '1px solid #2A2A2A' : 'none',
        textAlign: isSystem ? 'center' : 'left',
      }}
    >
      {text}
    </motion.div>
  );
}
