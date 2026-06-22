import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';

export const AboutMe: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <motion.div
      className="max-w-6xl mx-auto w-full py-8 md:py-16 px-4"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Page Title */}
      <motion.div className="mb-12 md:mb-16 text-left" variants={itemVariants}>
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A880] font-sans font-semibold mb-2 block">
          WHO I AM
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-[#F5F5F7]">
          About Me
        </h2>
        <div className="h-[1px] w-20 bg-[#C5A880]/40 mt-4" />
      </motion.div>

      {/* Editorial Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        {/* Left Side: Elegant Large Text / Graphic */}
        <motion.div className="lg:col-span-5 space-y-6" variants={itemVariants}>
          <div className="border border-[#C5A880]/10 bg-[#121212]/50 backdrop-blur-sm p-8 rounded-2xl relative overflow-hidden shadow-2xl">
            {/* Ambient gold glow */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#C5A880]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#C5A880]/10 rounded-xl text-[#C5A880]">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#F5F5F7]">B.Tech CSE</h3>
                <p className="text-xs text-[#8E8A82]">Specialization in IT</p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-white/70">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-[#C5A880]/80" />
                <span>Mohan Babu University, Tirupati</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar size={16} className="text-[#C5A880]/80" />
                <span>Currently Pursuing Degree</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs text-white/40 uppercase tracking-widest font-mono">Academic Record</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-serif font-bold text-[#C5A880]">9.2</span>
                <span className="text-xs text-white/40 font-mono">CGPA</span>
              </div>
            </div>
          </div>

          {/* Academic Accolade Quote Card */}
          <div className="border border-white/5 p-6 rounded-2xl bg-[#0A0A0A] flex items-center gap-4">
            <Award size={24} className="text-[#C5A880]" />
            <p className="text-xs italic text-white/50 leading-relaxed">
              "Focusing on the intersections of automation, advanced growth strategy, and high-impact digital storytelling."
            </p>
          </div>
        </motion.div>

        {/* Right Side: Detailed Narrative */}
        <motion.div className="lg:col-span-7 space-y-6 text-[#8E8A82]" variants={itemVariants}>
          <p className="text-lg md:text-xl font-serif text-[#F5F5F7] leading-relaxed font-light">
            I am a business growth specialist, digital marketer, and technical designer who translates creative ideas into high-converting campaigns.
          </p>

          <p className="text-sm md:text-base leading-relaxed font-light">
            Combining academic rigor in Computer Science & Engineering (IT) with hands-on leadership as the founder of <strong>Flash Growth</strong>, I bridge the gap between creative visual content and automated business logic. I build intelligent marketing systems that don't just capture attention—they nurture prospects and scale businesses programmatically.
          </p>

          <p className="text-sm md:text-base leading-relaxed font-light">
            My engineering background equips me with a analytical mindset to design automated workflows using APIs and n8n, deploy machine learning models (like Sentence Transformers), and construct robust lead generation funnels. On the creative side, I orchestrate complete post-production campaigns, delivering premium, cinematic video packages for top-tier clients.
          </p>

          <div className="pt-4 grid grid-cols-2 gap-4 border-t border-white/5">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold mb-1">Creative Director</p>
              <p className="text-xs text-white/40">Visual Storytelling & Video Assets</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold mb-1">Workflow Architect</p>
              <p className="text-xs text-white/40">AI Engines & Custom Integrations</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
