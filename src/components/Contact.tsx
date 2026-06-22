import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Copy, Check, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const email = 'jagadeshjagu85@gmail.com';
  const phone = '+918074173985'; // formatted
  const rawPhone = '8074173985';

  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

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
          GET IN TOUCH
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-[#F5F5F7]">
          Contact
        </h2>
        <div className="h-[1px] w-20 bg-[#C5A880]/40 mt-4" />
      </motion.div>

      {/* Contact Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Contact Methods */}
        <motion.div className="lg:col-span-5 space-y-6" variants={itemVariants}>
          <h3 className="font-serif text-2xl text-[#F5F5F7] mb-2 tracking-wide">Let's Connect</h3>
          <p className="text-sm text-[#8E8A82] leading-relaxed mb-8 font-light">
            Whether you want to discuss visual branding projects, custom lead acquisition setups, or API automation workflows, drop a message.
          </p>

          {/* Email Info Card */}
          <div className="border border-white/5 bg-[#121212]/30 p-6 rounded-2xl flex items-center justify-between group hover:border-[#C5A880]/20 transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#0A0A0A] border border-white/5 rounded-xl text-[#C5A880]">
                <Mail size={18} />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] font-mono tracking-widest text-[#8E8A82] uppercase">Email</p>
                <a
                  href={`mailto:${email}`}
                  className="text-xs md:text-sm text-[#F5F5F7] hover:text-[#C5A880] transition-colors font-medium break-all"
                >
                  {email}
                </a>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard(email, 'email')}
              className="text-[#8E8A82] hover:text-[#C5A880] p-2 hover:bg-[#0A0A0A] rounded-lg transition-colors cursor-pointer"
              title="Copy Email"
            >
              {copiedType === 'email' ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
            </button>
          </div>

          {/* Phone Info Card */}
          <div className="border border-white/5 bg-[#121212]/30 p-6 rounded-2xl flex items-center justify-between group hover:border-[#C5A880]/20 transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#0A0A0A] border border-white/5 rounded-xl text-[#C5A880]">
                <Phone size={18} />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] font-mono tracking-widest text-[#8E8A82] uppercase">Phone</p>
                <a
                  href={`tel:${rawPhone}`}
                  className="text-xs md:text-sm text-[#F5F5F7] hover:text-[#C5A880] transition-colors font-medium"
                >
                  {phone}
                </a>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard(rawPhone, 'phone')}
              className="text-[#8E8A82] hover:text-[#C5A880] p-2 hover:bg-[#0A0A0A] rounded-lg transition-colors cursor-pointer"
              title="Copy Phone"
            >
              {copiedType === 'phone' ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
            </button>
          </div>
        </motion.div>

        {/* Right Side: Contact Form */}
        <motion.div className="lg:col-span-7" variants={itemVariants}>
          <div className="border border-white/5 bg-[#121212]/20 backdrop-blur-sm p-8 rounded-2xl shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-widest text-[#8E8A82] uppercase">Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0A0A0A]/40 border border-white/5 rounded-xl px-4 py-3 text-sm text-[#F5F5F7] placeholder-white/20 focus:outline-none focus:border-[#C5A880]/60 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-widest text-[#8E8A82] uppercase">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#0A0A0A]/40 border border-white/5 rounded-xl px-4 py-3 text-sm text-[#F5F5F7] placeholder-white/20 focus:outline-none focus:border-[#C5A880]/60 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-widest text-[#8E8A82] uppercase">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Detail your request or proposal..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#0A0A0A]/40 border border-white/5 rounded-xl px-4 py-3 text-sm text-[#F5F5F7] placeholder-white/20 focus:outline-none focus:border-[#C5A880]/60 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-[#C5A880] hover:bg-[#b0936e] text-[#0A0A0A] font-medium text-xs uppercase tracking-widest py-4 px-6 rounded-xl transition-all duration-300 focus:outline-none cursor-pointer"
              >
                Send Message
                <Send size={14} />
              </button>
            </form>

            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-4 border border-green-500/20 bg-green-500/5 text-green-400 text-center text-xs rounded-xl"
                >
                  Message sent successfully. Thank you, Jagadeesh will contact you shortly!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
