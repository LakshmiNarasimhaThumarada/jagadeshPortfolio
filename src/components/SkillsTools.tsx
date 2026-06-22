import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, Layers } from 'lucide-react';

export const SkillsTools: React.FC = () => {
  const skills = [
    'Video Editing',
    'Digital Marketing',
    'Social Media Marketing',
    'Brand Strategy',
    'Lead Generation',
    'Content Marketing',
    'Business Development',
    'Growth Strategy',
    'n8n & Automations',
    'APIs & Integrations',
    'Workflow Automation',
    'Sentence Transformers',
    'Prompt Engineering',
  ];

  const toolsCategory = [
    {
      title: 'Creative Suite',
      icon: <Layers size={18} className="text-[#C5A880]" />,
      items: ['Adobe Premiere Pro', 'After Effects', 'Adobe Photoshop', 'Capcut', 'Inshot'],
    },
    {
      title: 'AI Models & Platforms',
      icon: <Cpu size={18} className="text-[#C5A880]" />,
      items: [
        'ChatGPT',
        'Claude',
        'Gemini',
        'Sora',
        'Midjourney',
        'Nano Banana',
        'HeyGen',
        'ElevenLabs',
        'Veo 3',
        'Kling AI',
        'Hailuo AI',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
          CAPABILITIES
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-[#F5F5F7]">
          Skills & Tools
        </h2>
        <div className="h-[1px] w-20 bg-[#C5A880]/40 mt-4" />
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        {/* Left Side: Skills & Strategy */}
        <motion.div className="lg:col-span-5 space-y-6" variants={itemVariants}>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles size={20} className="text-[#C5A880]" />
            <h3 className="font-serif text-2xl text-[#F5F5F7] tracking-wide">Core Competencies</h3>
          </div>
          <p className="text-sm text-[#8E8A82] leading-relaxed mb-6 font-light">
            Strategic principles, frameworks, and engineering concepts applied to growth operations and digital branding.
          </p>

          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <motion.span
                key={skill}
                className="px-4 py-2 border border-white/5 hover:border-[#C5A880]/40 rounded-lg text-xs tracking-wider text-[#8E8A82] hover:text-[#F5F5F7] bg-[#121212]/30 hover:bg-[#121212]/70 transition-all duration-300 cursor-default"
                whileHover={{ y: -2 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Tools Grid */}
        <motion.div className="lg:col-span-7 space-y-8" variants={itemVariants}>
          {toolsCategory.map((cat, index) => (
            <div key={index} className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b border-white/5">
                {cat.icon}
                <h4 className="font-serif text-lg text-[#F5F5F7] tracking-wide">{cat.title}</h4>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {cat.items.map((tool) => (
                  <motion.div
                    key={tool}
                    className="p-3 border border-white/5 bg-[#121212]/40 rounded-xl flex items-center justify-start hover:border-[#C5A880]/30 transition-colors group cursor-default"
                    whileHover={{ scale: 1.02 }}
                  >
                    <span className="text-xs tracking-wide text-[#8E8A82] group-hover:text-[#F5F5F7] transition-colors">
                      {tool}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};
