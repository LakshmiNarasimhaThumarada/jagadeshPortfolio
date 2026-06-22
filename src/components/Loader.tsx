import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [step, setStep] = useState<'intro' | 'focus' | 'shutter' | 'flash' | 'done'>('intro');

  useEffect(() => {
    // Stage 1: Intro (0s - 0.4s)
    const focusTimer = setTimeout(() => {
      setStep('focus');
    }, 400);

    // Stage 2: Trigger Shutter (0.4s - 0.9s)
    const shutterTimer = setTimeout(() => {
      setStep('shutter');
    }, 900);

    // Stage 3: Flash (0.9s - 1.1s)
    const flashTimer = setTimeout(() => {
      setStep('flash');
    }, 1100);

    // Stage 4: Done (1.1s - 1.5s)
    const doneTimer = setTimeout(() => {
      setStep('done');
      onComplete();
    }, 1500);

    return () => {
      clearTimeout(focusTimer);
      clearTimeout(shutterTimer);
      clearTimeout(flashTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {step !== 'done' && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A] overflow-hidden select-none"
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
        >
          {/* Shutter Flash Overlay */}
          {step === 'flash' && (
            <motion.div
              className="absolute inset-0 bg-white z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          )}

          {/* Luxury Gold/Champagne Flash Overlay */}
          {step === 'flash' && (
            <motion.div
              className="absolute inset-0 bg-[#C5A880]/30 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.8, 0] }}
              transition={{ duration: 0.4, delay: 0.05, ease: 'easeOut' }}
            />
          )}

          {/* Viewfinder Overlay Frame */}
          <div className="absolute inset-8 border border-white/5 pointer-events-none flex flex-col justify-between p-4">
            <div className="flex justify-between w-full">
              <div className="w-6 h-6 border-t-2 border-l-2 border-white/30" />
              <div className="w-6 h-6 border-t-2 border-r-2 border-white/30" />
            </div>
            {/* Viewfinder Info */}
            <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-[#8E8A82]">
              <div>F3.2</div>
              <div>1/250s</div>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                REC
              </div>
              <div>ISO 400</div>
              <div>9.2 EV</div>
            </div>
            <div className="flex justify-between w-full">
              <div className="w-6 h-6 border-b-2 border-l-2 border-white/30" />
              <div className="w-6 h-6 border-b-2 border-r-2 border-white/30" />
            </div>
          </div>

          {/* Camera Frame */}
          <div className="relative flex flex-col items-center max-w-md px-4">
            {/* Viewfinder Center Grid */}
            <svg
              className="absolute inset-0 w-full h-full text-white/5 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line x1="50%" y1="0" x2="50%" y2="100%" stroke="currentColor" strokeDasharray="4 8" />
              <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeDasharray="4 8" />
            </svg>

            {/* Core Camera Body and Person Silhouette */}
            <div className="relative z-10 flex flex-col items-center">
              {/* Camera Lens Housing */}
              <motion.div
                className="w-64 h-64 rounded-full border border-[#C5A880]/20 flex items-center justify-center bg-[#121212] relative shadow-[0_0_50px_rgba(197,168,128,0.03)]"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Outer Rotating Rim */}
                <motion.div
                  className="absolute inset-2 rounded-full border border-dashed border-[#C5A880]/40"
                  animate={{ rotate: step === 'focus' ? 180 : step === 'shutter' ? 360 : 0 }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                />

                {/* Inner Ring (Autofocus Brackets) */}
                <motion.div
                  className="absolute inset-6 rounded-full border-2 border-transparent border-t-[#C5A880]/60 border-b-[#C5A880]/60"
                  animate={{ rotate: step === 'focus' ? -90 : step === 'shutter' ? -270 : 0 }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                />

                {/* Aperture Shutter Blades (Visual Close) */}
                <motion.div
                  className={`absolute inset-10 rounded-full bg-black/90 border border-white/5 flex items-center justify-center transition-transform duration-200 ease-in-out ${
                    step === 'shutter' || step === 'flash' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                  }`}
                />

                {/* Person Silhouette Inside the Lens View */}
                <div className="relative z-20 w-32 h-32 rounded-full overflow-hidden flex items-center justify-center">
                  <motion.svg
                    className="w-24 h-24 text-[#8E8A82]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 0.85 }}
                    transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
                  >
                    {/* Person Outline */}
                    <path
                      d="M12 11c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z"
                      fill="currentColor"
                      fillOpacity="0.1"
                    />
                  </motion.svg>

                  {/* Red/Gold Focus Target Dots */}
                  <AnimatePresence>
                    {step === 'focus' && (
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ scale: 1.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                      >
                        <div className="w-16 h-16 border-2 border-red-500/60 rounded-full border-dotted animate-spin" style={{ animationDuration: '8s' }} />
                        <div className="absolute w-2 h-2 bg-red-500 rounded-full" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Status and Name Indicators */}
              <div className="mt-8 text-center h-16 overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="font-serif text-xs tracking-[0.2em] text-[#C5A880] uppercase mb-1">
                    {step === 'intro' && 'Booting Viewfinder...'}
                    {step === 'focus' && 'Locking Focus on Subject...'}
                    {step === 'shutter' && 'Capturing Portait...'}
                    {step === 'flash' && 'CLICK'}
                  </p>
                  <p className="font-sans text-[10px] text-white/40 uppercase tracking-widest font-light">
                    Jagadeesh Portfolio System
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Lower status message bar */}
          <div className="absolute bottom-6 left-12 right-12 flex justify-between items-center text-[10px] text-white/20 font-mono">
            <span>MEM: 9.2MB</span>
            <span>SYS OK</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
