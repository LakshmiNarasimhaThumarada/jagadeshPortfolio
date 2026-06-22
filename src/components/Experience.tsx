import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, Users, Clapperboard, Award } from 'lucide-react';

export const Experience: React.FC = () => {
  const responsibilities = [
    {
      title: 'Growth & Strategy',
      desc: 'Developed comprehensive marketing strategies to improve brand awareness and generate qualified leads for diverse clients.',
      icon: <TrendingUp size={16} className="text-[#C5A880]" />,
    },
    {
      title: 'Client Operations & Acquisition',
      desc: 'Managed the full client lifecycle: acquisition, campaign planning, goal definition, and content marketing initiatives.',
      icon: <Users size={16} className="text-[#C5A880]" />,
    },
    {
      title: 'Creative Direction',
      desc: 'Led post-production, video editing, and content creation for social media networks and high-converting marketing campaigns.',
      icon: <Clapperboard size={16} className="text-[#C5A880]" />,
    },
    {
      title: 'Custom Consulting',
      desc: 'Delivered tailored marketing plans, identifying online presence gaps and engineering workflow automation solutions.',
      icon: <Award size={16} className="text-[#C5A880]" />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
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
      {/* Section Title */}
      <motion.div className="mb-12 md:mb-16 text-left" variants={itemVariants}>
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A880] font-sans font-semibold mb-2 block">
          HISTORY
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-[#F5F5F7]">
          Experience
        </h2>
        <div className="h-[1px] w-20 bg-[#C5A880]/40 mt-4" />
      </motion.div>

      {/* Main Experience Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        {/* Left Column: Company Card */}
        <motion.div className="lg:col-span-4" variants={itemVariants}>
          <div className="border border-[#C5A880]/15 bg-[#121212]/40 backdrop-blur-sm p-8 rounded-2xl relative shadow-xl">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Briefcase size={80} className="text-[#C5A880]" />
            </div>

            <span className="text-[9px] font-mono tracking-widest text-[#C5A880] uppercase bg-[#C5A880]/10 px-2.5 py-1 rounded-full">
              Agency Founder
            </span>

            <h3 className="font-serif text-3xl text-[#F5F5F7] mt-6 mb-1">
              Flash Growth
            </h3>
            <p className="text-xs text-[#8E8A82] tracking-wider uppercase font-light">
              Marketing & Growth Agency
            </p>

            <div className="h-[1px] w-full bg-white/5 my-6" />

            <div className="space-y-4">
              <div className="text-xs text-[#8E8A82] font-light leading-relaxed">
                Founded and managed Flash Growth, a business growth and marketing agency centered around client acquisition, content marketing, and systems automation.
              </div>

              <div className="flex flex-col gap-1.5 text-xs text-[#C5A880]">
                <span>• B2B Lead Gen Funnels</span>
                <span>• Cinematic Video Production</span>
                <span>• API integrations & n8n Workflows</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Key Duties & Pillars */}
        <motion.div className="lg:col-span-8 space-y-6" variants={itemVariants}>
          <h4 className="font-serif text-xl text-[#F5F5F7] tracking-wider mb-6">
            Operational Highlights & Client Impact
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {responsibilities.map((item, idx) => (
              <div
                key={idx}
                className="p-6 border border-white/5 bg-[#121212]/20 hover:bg-[#121212]/40 hover:border-[#C5A880]/20 rounded-2xl transition-all duration-300 flex items-start gap-4 group"
              >
                <div className="p-3 bg-[#121212] group-hover:bg-[#C5A880]/10 border border-white/5 rounded-xl transition-colors">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h5 className="font-sans font-semibold text-xs tracking-wider uppercase text-[#F5F5F7]">
                    {item.title}
                  </h5>
                  <p className="text-xs text-[#8E8A82] leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
