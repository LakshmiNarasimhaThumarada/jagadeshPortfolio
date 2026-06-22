import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Youtube, ArrowUpRight, TrendingUp } from 'lucide-react';

export const Work: React.FC = () => {
  const projects = [
    {
      title: '@xfactor_2030',
      platform: 'Instagram Video & Growth',
      description: 'Edited high-impact visual campaigns and managed publishing schedules. Reached the brand to the public and drove significant organic follower acquisition.',
      link: 'https://www.instagram.com/xfactor_2030?igsh=OGFscGV4YzNubjcz',
      icon: <Instagram size={20} className="text-[#C5A880]" />,
      stats: 'Brand Reach & Followers'
    },
    {
      title: 'LinkedIn Executive Growth',
      platform: '@kashiviswanathkosuri',
      description: 'Produced and edited executive-level video content for a LinkedIn veteran of 10+ years. Boosted audience retention and profile follower metrics.',
      link: 'https://www.instagram.com/kashiviswanathkosuri?igsh=MXR2a3lwNTh1bzFhdg==',
      icon: <Instagram size={20} className="text-[#C5A880]" />,
      stats: 'Audience Authority'
    },
    {
      title: 'Rajesh Breakdowns',
      platform: 'YouTube Video Post-Production',
      description: 'Full-service editing, storytelling structure, pacing, and graphics for YouTube breakdown content, maintaining high subscriber retention rates.',
      link: 'https://www.youtube.com/@Rajeshbreakdowns',
      icon: <Youtube size={20} className="text-[#C5A880]" />,
      stats: 'Cinematic Storytelling'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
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
          CREATIVE PORTFOLIO
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-[#F5F5F7]">
          Featured Work
        </h2>
        <div className="h-[1px] w-20 bg-[#C5A880]/40 mt-4" />
      </motion.div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="group border border-white/5 bg-[#121212]/30 hover:bg-[#121212]/50 hover:border-[#C5A880]/20 rounded-2xl p-6 md:p-8 flex flex-col justify-between h-[360px] shadow-xl relative overflow-hidden transition-all duration-500"
            variants={itemVariants}
            whileHover={{ y: -6 }}
          >
            {/* Ambient Background Gold Glow on hover */}
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-[#C5A880]/2 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div>
              {/* Header: Platform & Icon */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-mono tracking-widest text-[#8E8A82] uppercase">
                  {project.platform}
                </span>
                <div className="p-2.5 bg-[#0A0A0A] border border-white/5 rounded-xl group-hover:border-[#C5A880]/20 transition-all duration-300">
                  {project.icon}
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-serif text-2xl text-[#F5F5F7] mb-4 group-hover:text-[#C5A880] transition-colors">
                {project.title}
              </h3>
              <p className="text-xs text-[#8E8A82] leading-relaxed font-light">
                {project.description}
              </p>
            </div>

            {/* Footer Stats & Outlink */}
            <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-auto">
              <div className="flex items-center gap-2">
                <TrendingUp size={12} className="text-[#C5A880]/70" />
                <span className="text-[9px] font-mono uppercase tracking-widest text-[#C5A880]">
                  {project.stats}
                </span>
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-[#F5F5F7] group-hover:text-[#C5A880] transition-colors focus:outline-none font-medium"
              >
                View Project
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
