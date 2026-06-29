import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo, ChatBubble, PrimaryBtn } from './UI';
import { BRANDS } from '../data/quizData';

const VOICE_STEPS = [
  'height','weight','waist','hip','waistFit','rise','thigh','brands','brandSizes','frustration'
];

const WORDS_TO_NUM = {
  zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,
  nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,
  sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,
  'twenty-one':21,'twenty-two':22,'twenty-three':23,'twenty-four':24,
  'twenty-five':25,'twenty-six':26,'twenty-seven':27,'twenty-eight':28,
  'twenty-nine':29,'thirty':30,'thirty-one':31,'thirty-two':32,
  'thirty-three':33,'thirty-four':34,'thirty-five':35,'thirty-six':36,
  'forty':40,'fifty':50,'sixty':60,
};

function wordsToNumber(text) {
  let t = text.toLowerCase();
  Object.entries(WORDS_TO_NUM).forEach(([w,n]) => {
    t = t.replace(new RegExp('\\b' + w + '\\b', 'g'), String(n));
  });
  return t;
}

function parseHeight(text) {
  let t = wordsToNumber(text.toLowerCase());
  const m = t.match(/(\d+)\s*(?:foot|feet|ft|'|′|`)\s*(\d+)?/);
  if (m) {
    const ft = parseInt(m[1]);
    const inch = m[2] ? parseInt(m[2]) : 0;
    const candidates = [`${ft}'${inch}"`, `${ft}'${inch > 0 ? inch : 0}"`];
    for (const c of candidates) {
      if (['4\'10"','4\'11"','5\'0"','5\'1"','5\'2"','5\'3"','5\'4"','5\'5"','5\'6"','5\'7"','5\'8"','5\'9"','5\'10"','5\'11"','6\'0"','6\'1"','6\'2"'].includes(c)) return c;
    }
    return `${ft}'${inch}"`;
  }
  return null;
}

function parseBrands(text) {
  const lower = text.toLowerCase();
  return BRANDS.filter(b => lower.includes(b.toLowerCase().split("'")[0].toLowerCase()));
}

export default function VoiceOnboarding({ onComplete, onBack }) {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('idle'); // idle, speaking, listening, processing
  const [isRecording, setIsRecording] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [micAvailable, setMicAvailable] = useState(true);
  const [voiceStep, setVoiceStep] = useState(0);
  const [voiceAnswers, setVoiceAnswers] = useState({});
  const [brandSizeIdx, setBrandSizeIdx] = useState(0);

  const chatRef = useRef(null);
  const recognitionRef = useRef(null);
  const stepRef = useRef(0);
  const answersRef = useRef({});
  const brandSizeIdxRef = useRef(0);

  // Sync refs
  useEffect(() => { stepRef.current = voiceStep; }, [voiceStep]);
  useEffect(() => { answersRef.current = voiceAnswers; }, [voiceAnswers]);
  useEffect(() => { brandSizeIdxRef.current = brandSizeIdx; }, [brandSizeIdx]);

  // Scroll chat
  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    // Check mic
    navigator.mediaDevices?.getUserMedia({ audio: true })
      .then(() => setMicAvailable(true))
      .catch(() => setMicAvailable(false));

    // Load voices then start
    const startAfterVoices = () => {
      setTimeout(() => askQuestion(0, {}), 700);
    };
    if (speechSynthesis.getVoices().length) startAfterVoices();
    else { speechSynthesis.onvoiceschanged = startAfterVoices; }

    return () => {
      speechSynthesis.cancel();
      if (recognitionRef.current) { try { recognitionRef.current.stop(); } catch(e){} }
    };
  }, []);

  const addMsg = (type, text) => {
    setMessages(prev => [...prev, { type, text, id: Date.now() + Math.random() }]);
  };

  const speak = (text, onEnd) => {
    speechSynthesis.cancel();
    setStatus('speaking');
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.9;
    utter.pitch = 1.05;
    utter.volume = 1;
    const voices = speechSynthesis.getVoices();
    const preferred = voices.find(v => /samantha|karen|victoria|zira|google us|female/i.test(v.name));
    if (preferred) utter.voice = preferred;
    utter.onend = () => { setStatus('idle'); if (onEnd) onEnd(); };
    utter.onerror = () => { setStatus('idle'); if (onEnd) onEnd(); };
    speechSynthesis.speak(utter);
  };

  const QUESTIONS = {
    height: "Hi! I'm your Jackie Jeans fit stylist. I'll ask you ten quick questions to find your perfect pair. Let's start — what's your height?",
    weight: "Great! What's your weight in pounds? This is completely optional — just say 'skip' if you'd prefer not to share.",
    waist: "Perfect. What's your waist measurement in inches? That's at the narrowest point.",
    hip: "Got it! And your hip measurement — at the fullest point, in inches?",
    waistFit: "Wonderful. How do you like jeans to fit at the waist — snug, slightly relaxed, or relaxed?",
    rise: "And where do you like the waistband to sit? High rise, mid rise, or low rise?",
    thigh: "Almost there! How should jeans fit through your thighs — fitted, relaxed, or loose?",
    brands: "Which denim brands have you worn before? Just name a few — like Levi's, Zara, Calvin Klein, or any others.",
    brandSizes: (brands, idx) => `What size do you usually wear in ${brands[idx]}?`,
    frustration: "Last one! What's your biggest frustration when buying jeans? For example: waist gap, hip tightness, wrong length, thigh fit, or rise issues.",
  };

  const askQuestion = (step, answers, bsIdx = 0) => {
    const key = VOICE_STEPS[step];
    let q;
    if (key === 'brandSizes') {
      const brands = answers.brands || [];
      if (!brands.length || bsIdx >= brands.length) {
        proceedToNextStep(step, answers, bsIdx);
        return;
      }
      q = QUESTIONS.brandSizes(brands, bsIdx);
    } else {
      q = QUESTIONS[key];
    }
    addMsg('ai', q);
    speak(q, () => {
      setStatus('listening');
      startListening();
    });
  };

  const startListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setMicAvailable(false); setStatus('idle'); return; }

    const rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    recognitionRef.current = rec;

    rec.onstart = () => setIsRecording(true);
    rec.onend = () => setIsRecording(false);
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      handleUserAnswer(transcript);
    };
    rec.onerror = (e) => {
      setIsRecording(false);
      setStatus('idle');
      if (e.error !== 'aborted') {
        addMsg('system', 'Didn\'t catch that — please try again or type below.');
      }
    };
    try { rec.start(); } catch(e) { setMicAvailable(false); }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch(e){}
    }
    setIsRecording(false);
    setStatus('idle');
  };

  const toggleMic = () => {
    if (isRecording) { stopListening(); }
    else { setStatus('listening'); startListening(); }
  };

  const handleUserAnswer = (text) => {
    addMsg('user', text);
    setStatus('processing');
    processAnswer(text, stepRef.current, { ...answersRef.current }, brandSizeIdxRef.current);
  };

  const reprompt = (msg) => {
    addMsg('ai', msg);
    speak(msg, () => { setStatus('listening'); startListening(); });
  };

  const processAnswer = (text, step, answers, bsIdx) => {
    const key = VOICE_STEPS[step];
    let confirm = '';
    let newAnswers = { ...answers };
    let newStep = step;
    let newBsIdx = bsIdx;

    if (key === 'height') {
      const h = parseHeight(text);
      if (!h) { reprompt("I didn't quite catch that. Could you say your height again? For example, 'five foot six'."); return; }
      newAnswers.height = h;
      confirm = `${h} — perfect. `;
      newStep++;

    } else if (key === 'weight') {
      if (/skip|pass|no|rather not|prefer not|dont|don't/i.test(text)) {
        newAnswers.weight = null;
        confirm = "No problem at all, skipping that. ";
      } else {
        let t = wordsToNumber(text);
        const num = t.match(/\d+/);
        if (!num) { reprompt("What's your weight in pounds? Or just say 'skip' to move on."); return; }
        newAnswers.weight = num[0];
        confirm = `${num[0]} pounds — noted. `;
      }
      newStep++;

    } else if (key === 'waist') {
      let t = wordsToNumber(text);
      const num = t.match(/\d+/);
      if (!num || +num[0] < 22 || +num[0] > 54) { reprompt("Could you repeat your waist measurement in inches? For example, 'thirty inches'."); return; }
      newAnswers.waist = `${num[0]}"`;
      confirm = `Waist ${num[0]} inches — got it. `;
      newStep++;

    } else if (key === 'hip') {
      let t = wordsToNumber(text);
      const num = t.match(/\d+/);
      if (!num || +num[0] < 30 || +num[0] > 62) { reprompt("Could you say your hip measurement in inches? For example, 'forty inches'."); return; }
      newAnswers.hip = `${num[0]}"`;
      confirm = `Hips at ${num[0]} inches — lovely. `;
      newStep++;

    } else if (key === 'waistFit') {
      let val = null;
      if (/snug|tight|close/i.test(text)) val = 'snug';
      else if (/slightly/i.test(text)) val = 'slightly_relaxed';
      else if (/relax|loose|comfort/i.test(text)) val = 'relaxed';
      if (!val) { reprompt("Please say snug, slightly relaxed, or relaxed."); return; }
      newAnswers.waistFit = val;
      confirm = `${val.replace('_', ' ')} at the waist — noted. `;
      newStep++;

    } else if (key === 'rise') {
      let val = null;
      if (/high/i.test(text)) val = 'high';
      else if (/mid/i.test(text)) val = 'mid';
      else if (/low/i.test(text)) val = 'low';
      if (!val) { reprompt("Did you say high rise, mid rise, or low rise?"); return; }
      newAnswers.rise = val;
      confirm = `${val} rise — beautiful. `;
      newStep++;

    } else if (key === 'thigh') {
      let val = null;
      if (/fit|slim|close|skinny/i.test(text)) val = 'fitted';
      else if (/relax/i.test(text)) val = 'relaxed';
      else if (/loose|baggy|wide/i.test(text)) val = 'loose';
      if (!val) { reprompt("Did you say fitted, relaxed, or loose through the thighs?"); return; }
      newAnswers.thigh = val;
      confirm = `${val} through the thighs — perfect. `;
      newStep++;

    } else if (key === 'brands') {
      const found = parseBrands(text);
      if (!found.length) { reprompt("I didn't catch any brand names. Could you name a few denim brands you've worn? Like Levi's, H&M, or Zara."); return; }
      newAnswers.brands = found;
      newBsIdx = 0;
      confirm = `Got it — ${found.join(', ')}. `;
      newStep++;

    } else if (key === 'brandSizes') {
      if (!newAnswers.brandSizes) newAnswers.brandSizes = {};
      const brand = newAnswers.brands[bsIdx];
      let t = wordsToNumber(text);
      const num = t.match(/\d+/);
      const sizeWord = text.match(/x-?small|xs|small|medium|large|x-?large|xl|xxl/i);
      const size = num ? num[0] : sizeWord ? sizeWord[0].toUpperCase() : text.trim().slice(0, 10);
      newAnswers.brandSizes[brand] = size;
      newBsIdx = bsIdx + 1;

      if (newBsIdx < newAnswers.brands.length) {
        const nextBrand = newAnswers.brands[newBsIdx];
        const msg = `Size ${size} in ${brand} — got it. What about ${nextBrand}?`;
        setVoiceAnswers(newAnswers);
        setBrandSizeIdx(newBsIdx);
        addMsg('ai', msg);
        speak(msg, () => { setStatus('listening'); startListening(); });
        return;
      } else {
        confirm = `And size ${size} in ${brand}. `;
        newStep++;
        newBsIdx = 0;
      }

    } else if (key === 'frustration') {
      let val = 'other';
      if (/waist|gap/i.test(text)) val = 'waist_gap';
      else if (/hip/i.test(text)) val = 'hip_tightness';
      else if (/length|long|short/i.test(text)) val = 'wrong_length';
      else if (/thigh/i.test(text)) val = 'thigh_fit';
      else if (/rise/i.test(text)) val = 'rise';
      newAnswers.frustration = val;
      confirm = `Understood — ${val.replace('_', ' ')}. `;
      newStep++;
    }

    setVoiceAnswers(newAnswers);
    setVoiceStep(newStep);
    setBrandSizeIdx(newBsIdx);

    if (newStep >= VOICE_STEPS.length) {
      const doneMsg = confirm + "That's everything I need! Your fit profile looks great. Taking you to the store now…";
      addMsg('ai', doneMsg);
      speak(doneMsg, () => {
        setTimeout(() => onComplete(newAnswers), 1000);
      });
    } else {
      if (confirm) {
        addMsg('ai', confirm);
        speak(confirm, () => {
          setTimeout(() => {
            askQuestion(newStep, newAnswers, newBsIdx);
          }, 200);
        });
      } else {
        askQuestion(newStep, newAnswers, newBsIdx);
      }
    }
  };

  const sendTextAnswer = () => {
    const val = textInput.trim();
    if (!val) return;
    setTextInput('');
    stopListening();
    handleUserAnswer(val);
  };

  const progress = Math.round((voiceStep / VOICE_STEPS.length) * 100);

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      background: '#0C0C0C', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '14px 20px',
        display: 'flex', alignItems: 'center', gap: 12,
        borderBottom: '1px solid #1A1A1A', flexShrink: 0,
      }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#555', fontSize: 22, cursor: 'pointer', padding: '2px 6px' }}>←</button>
        <div style={{ flex: 1 }}><Logo size="md" /></div>
        <span style={{ fontSize: 11, color: '#444', letterSpacing: '1px', textTransform: 'uppercase' }}>Fit Stylist</span>
      </div>

      {/* Progress */}
      <div style={{ height: 2, background: '#1A1A1A', flexShrink: 0 }}>
        <motion.div animate={{ width: `${progress}%` }} style={{ height: '100%', background: '#C9A84C' }} transition={{ duration: 0.4 }} />
      </div>

      {/* Orb + status */}
      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 0 16px' }}>
        <VoiceOrb status={status} isRecording={isRecording} />
        <StatusLabel status={status} isRecording={isRecording} />
      </div>

      {/* Chat */}
      <div
        ref={chatRef}
        style={{
          flex: 1, overflowY: 'auto',
          padding: '8px 20px 16px',
          display: 'flex', flexDirection: 'column', gap: 12,
          maxWidth: 480, margin: '0 auto', width: '100%',
        }}
      >
        <AnimatePresence initial={false}>
          {messages.map(m => <ChatBubble key={m.id} type={m.type} text={m.text} />)}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div style={{
        flexShrink: 0,
        padding: '12px 20px 32px',
        background: 'linear-gradient(to top, #0C0C0C 80%, transparent)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
      }}>
        {/* Text fallback */}
        <div style={{ display: 'flex', gap: 8, width: '100%', maxWidth: 440 }}>
          <input
            value={textInput}
            onChange={e => setTextInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendTextAnswer()}
            placeholder="Type if mic isn't working…"
            style={{
              flex: 1, padding: '11px 16px',
              background: '#161616', border: '1px solid #2A2A2A',
              borderRadius: 10, color: '#FAFAF8', fontSize: 14,
              outline: 'none',
            }}
          />
          <button
            onClick={sendTextAnswer}
            style={{
              padding: '11px 16px', background: '#1B3A6B',
              border: 'none', borderRadius: 10, color: 'white',
              fontSize: 16, cursor: 'pointer',
            }}
          >↑</button>
        </div>

        {/* Mic button */}
        {micAvailable && (
          <motion.button
            whileTap={{ scale: 0.93 }}
            onClick={toggleMic}
            disabled={status === 'speaking' || status === 'processing'}
            style={{
              width: 64, height: 64, borderRadius: '50%',
              background: isRecording ? '#C62828' : '#1B3A6B',
              border: 'none', color: 'white', fontSize: 24,
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: isRecording ? '0 0 0 8px rgba(198,40,40,0.15)' : '0 4px 20px rgba(27,58,107,0.4)',
              transition: 'background 0.2s, box-shadow 0.2s',
              opacity: (status === 'speaking' || status === 'processing') ? 0.4 : 1,
            }}
          >
            {isRecording ? '⏹' : '🎤'}
          </motion.button>
        )}
        <span style={{ fontSize: 11, color: '#444', letterSpacing: '0.5px' }}>
          {!micAvailable ? 'Use text input above' : isRecording ? 'Listening — tap to stop' : status === 'speaking' ? 'AI is speaking…' : 'Tap mic to answer'}
        </span>
        <span style={{ fontSize: 11, color: '#333' }}>
          {voiceStep} of {VOICE_STEPS.length} questions
        </span>
      </div>
    </div>
  );
}

function VoiceOrb({ status, isRecording }) {
  const orbColor = isRecording ? '#8B1A1A' : status === 'speaking' ? '#1B3A6B' : '#111827';
  const glowColor = isRecording ? 'rgba(198,40,40,0.3)' : status === 'speaking' ? 'rgba(27,58,107,0.4)' : 'transparent';

  return (
    <motion.div
      animate={{
        scale: isRecording ? [1, 1.06, 1] : status === 'speaking' ? [1, 1.04, 1] : 1,
        boxShadow: `0 0 0 ${isRecording || status === 'speaking' ? 20 : 0}px ${glowColor}`,
      }}
      transition={{ duration: 1.2, repeat: (isRecording || status === 'speaking') ? Infinity : 0, ease: 'easeInOut' }}
      style={{
        width: 90, height: 90, borderRadius: '50%',
        background: `radial-gradient(circle at 35% 35%, ${orbColor === '#111827' ? '#1E2A3A' : orbColor}, ${orbColor})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 32,
        border: `1px solid ${status === 'speaking' ? '#2A5298' : isRecording ? '#8B1A1A' : '#1E1E1E'}`,
      }}
    >
      {isRecording ? '🎙️' : status === 'speaking' ? '👗' : status === 'processing' ? '⚙️' : '👗'}
    </motion.div>
  );
}

function StatusLabel({ status, isRecording }) {
  const labels = {
    idle: ['Ready', '#444'],
    speaking: ['Speaking…', '#6A9BD8'],
    listening: ['Listening…', '#C9A84C'],
    processing: ['Processing…', '#888'],
  };
  const [label, color] = isRecording ? ['Listening…', '#C9A84C'] : (labels[status] || ['Ready', '#444']);
  return (
    <div style={{
      fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase',
      color, marginTop: 10, minHeight: 16,
    }}>
      {label}
    </div>
  );
}
