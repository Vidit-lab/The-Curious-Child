import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useWindowSize } from './hooks/useWindowSize';
import { STEPS } from './data';
import { ChartPanel } from './components/ChartPanel';
import { InsightBox } from './components/InsightBox';

const BG_URL =
  'https://res.cloudinary.com/de703619c/image/upload/f_auto,q_auto/GazingChild_ed9ebk';

export default function App() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const { isMobile, isTablet, isDesktop, height } = useWindowSize();

  const goNext = useCallback(() => {
    if (step < STEPS.length - 1) {
      setDirection(1);
      setStep((s) => s + 1);
    }
  }, [step]);

  const goPrev = useCallback(() => {
    if (step > 0) {
      setDirection(-1);
      setStep((s) => s - 1);
    }
  }, [step]);

  const isLast = step === STEPS.length - 1;
  const isFirst = step === 0;

  // Safe zone: content must stay within top 75% on desktop, 70% on mobile
  const safeHeight = Math.floor(height * (isMobile ? 0.68 : isTablet ? 0.72 : 0.76));

  // Chart height responds to screen
  const chartH = isMobile
    ? Math.min(280, safeHeight - 240)
    : isTablet
    ? Math.min(330, safeHeight - 260)
    : Math.min(380, safeHeight - 200);

  // Layout direction
  const isVertical = !isDesktop;

  const currentStep = STEPS[step];

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      {/* ── Background ── */}
      <div
        className="page-bg"
        style={{ backgroundImage: `url(${BG_URL})` }}
        aria-hidden="true"
      />
      <div className="page-overlay" aria-hidden="true" />

      {/* ── Scrollable Content ── */}
      <div className="page-content">
        <div
          style={{
            minHeight: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            padding: isMobile
              ? '24px 16px 96px'
              : isTablet
              ? '32px 24px 96px'
              : '36px 32px 96px',
            maxHeight: `${safeHeight}px`,
            overflow: 'hidden',
          }}
        >
          {/* ── Step Header ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`header-${step}`}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              style={{ textAlign: 'center', marginBottom: isMobile ? '14px' : '20px', width: '100%' }}
            >
              {/* Chapter label */}
              <p
                style={{
                  fontSize: '11px',
                  color: 'rgba(167,139,250,0.7)',
                  textTransform: 'uppercase',
                  letterSpacing: '1.2px',
                  marginBottom: '8px',
                  fontWeight: 500,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {currentStep.stepLabel}
              </p>

              {/* Main title */}
              <h1
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: isMobile
                    ? 'clamp(26px, 7vw, 34px)'
                    : isTablet
                    ? 'clamp(30px, 4.5vw, 42px)'
                    : 'clamp(34px, 3.5vw, 50px)',
                  fontWeight: 400,
                  color: '#fff',
                  margin: '0 0 6px',
                  lineHeight: 1.1,
                  letterSpacing: '-0.5px',
                  textShadow: '0 2px 24px rgba(0,0,0,0.7)',
                }}
              >
                {currentStep.title}
              </h1>

              {/* Subtitle */}
              <p
                style={{
                  fontSize: isMobile ? '13px' : '14.5px',
                  color: 'rgba(200,190,230,0.7)',
                  margin: 0,
                  fontFamily: "'Inter', sans-serif",
                  lineHeight: 1.5,
                  maxWidth: '560px',
                  marginLeft: 'auto',
                  marginRight: 'auto',
                }}
              >
                {currentStep.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* ── Content Row ── */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`content-${step}`}
              custom={direction}
              variants={{
                enter: (d: number) => ({ opacity: 0, y: d > 0 ? 28 : -28 }),
                center: { opacity: 1, y: 0 },
                exit: (d: number) => ({ opacity: 0, y: d > 0 ? -20 : 20 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                flexDirection: isVertical ? 'column' : 'row',
                gap: isMobile ? '16px' : isTablet ? '20px' : '28px',
                width: '100%',
                maxWidth: '1100px',
                alignItems: isVertical ? 'stretch' : 'stretch',
              }}
            >
              <ChartPanel
                stepIndex={step}
                chartHeight={chartH}
                isMobile={isMobile}
              />
              <div style={{ flex: isVertical ? 'unset' : '0.8', minWidth: 0 }}>
                <InsightBox step={currentStep} stepIndex={step} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Navigation Bar (sticky bottom) ── */}
      <nav
        className="nav-bar"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: isMobile ? '12px' : '20px',
          padding: isMobile ? '14px 16px 18px' : '16px 32px 20px',
          background: 'linear-gradient(to top, rgba(2,4,18,0.82) 0%, transparent 100%)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
        }}
        aria-label="Journey navigation"
      >
        <button
          className="btn-prev"
          onClick={goPrev}
          disabled={isFirst}
          aria-label="Previous chapter"
        >
          ← Back
        </button>

        {/* Step dots */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {STEPS.map((_, i) => (
            <button
              key={i}
              className={`step-dot ${i === step ? 'active' : ''}`}
              onClick={() => {
                setDirection(i > step ? 1 : -1);
                setStep(i);
              }}
              aria-label={`Go to chapter ${i + 1}`}
              aria-current={i === step ? 'step' : undefined}
            />
          ))}
        </div>

        <button
          className="btn-next"
          onClick={goNext}
          disabled={isLast}
          aria-label={isLast ? 'Journey complete' : 'Next chapter'}
        >
          {isLast ? 'Complete ✦' : 'Next →'}
        </button>
      </nav>
    </div>
  );
}
