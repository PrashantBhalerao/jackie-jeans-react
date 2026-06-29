# Jackie Jeans — Smart Fit Onboarding

A React + Vite onboarding app for Jackie Jeans with two flows:
1. **Manual Quiz** — 10-question guided form
2. **AI Voice Stylist** — voice-to-voice conversation (Web Speech API)

## Deploy in 60 seconds (Netlify)

1. Go to https://app.netlify.com/drop
2. Drag and drop the `dist/` folder
3. Done — live link instantly!

## OR: Deploy via Vercel

```bash
npm install
npm run build
npx vercel --prod
```

## Local Development

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── App.jsx                  # Screen routing
├── components/
│   ├── Landing.jsx          # Home screen (choose flow)
│   ├── ManualQuiz.jsx       # 10-step quiz controller
│   ├── QuizSteps.jsx        # All 10 individual question components
│   ├── VoiceOnboarding.jsx  # AI voice flow (Web Speech API)
│   ├── Complete.jsx         # Summary + redirect to store
│   └── UI.jsx               # Reusable components
└── data/
    └── quizData.js          # Quiz constants (heights, brands, etc.)
```

## Tech Stack

- React 19 + Vite 8
- Framer Motion (animations)
- Web Speech API (voice — no API key needed)
- Netlify / Vercel deploy
