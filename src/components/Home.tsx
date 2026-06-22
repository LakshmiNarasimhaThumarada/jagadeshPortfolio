import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HomeProps {
  onExplore: () => void;
}

export const Home: React.FC<HomeProps> = ({ onExplore }) => {
  return (
    <div className="relative w-full min-h-[calc(100vh-5rem)] flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 z-10 px-6 md:px-12 pt-28 pb-12 md:py-12 select-none max-w-7xl mx-auto">
      
      {/* Left Column: Premium Profile Picture Frame */}
      <div className="w-full md:w-5/12 flex justify-center items-center">
        <motion.div
          className="relative w-72 sm:w-80 md:w-full max-w-md aspect-[4/5] rounded-2xl overflow-hidden border border-[#C5A880]/20 shadow-[0_0_60px_rgba(197,168,128,0.06)] bg-[#121212] group"
          initial={{ opacity: 0, scale: 0.92, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Ambient Inner Shadow/Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#0A0A0A_95%)] z-10 pointer-events-none opacity-40" />

          {/* Profile Image (Loaded from public folder) */}
          <img
            src="/profilePic.png"
            alt="Jagadeesh Bheemalingam"
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            onError={(e) => {
              // Fallback styling if the image is missing
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />

          {/* Subtle gold overlay highlights on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent z-10 pointer-events-none opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
          
          {/* Interactive frame border highlight */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C5A880]/25 transition-colors duration-700 rounded-2xl z-20 pointer-events-none" />
        </motion.div>
      </div>

      {/* Right Column: Title & Subtitle Credentials */}
      <div className="w-full md:w-7/12 flex flex-col justify-center items-start text-left max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-[#C5A880] font-sans font-semibold mb-3 block">
            PORTFOLIO & PROFILE
          </span>
        </motion.div>

        {/* Large Luxury Serif Header */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-[#F5F5F7] leading-[1.08] tracking-wide mb-6">
          <motion.span
            className="block overflow-hidden"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            JAGADEESH
          </motion.span>
          <motion.span
            className="block overflow-hidden text-[#F5F5F7]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            BHEEMALINGAM
          </motion.span>
        </h1>

        {/* Subtitle / Role Tag */}
        <motion.div
          className="flex flex-col gap-2 mb-10"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <div className="h-[1px] w-24 bg-[#C5A880]/60 my-2" />
          <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#8E8A82] font-light">
            Founder of{' '}
            <span className="text-[#C5A880] not-italic font-semibold font-sans tracking-wide">
              Flash Growth
            </span>
          </p>
          <p className="text-xs text-white/40 tracking-wider uppercase font-sans font-light">
            Growth Agency Leader • Video Editor • Automations
          </p>
        </motion.div>

        {/* Explore Button */}
        <motion.button
          onClick={onExplore}
          className="group flex items-center gap-3 px-6 py-3.5 border border-[#C5A880]/30 hover:border-[#C5A880] rounded-full text-xs uppercase tracking-[0.25em] text-[#C5A880] hover:text-[#0A0A0A] hover:bg-[#C5A880] transition-all duration-500 ease-out focus:outline-none cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Explore Journey
          <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
        </motion.button>
      </div>

    </div>
  );
};
