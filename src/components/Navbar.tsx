import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'skills', label: 'Skills & Tools' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset scrolling slightly to account for the sticky navbar height (80px / 5rem)
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-[#0A0A0A]/40 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Left: Brand Logo Name */}
        <button
          onClick={() => handleLinkClick('home')}
          className="font-serif text-2xl font-bold tracking-[0.15em] text-[#F5F5F7] hover:text-[#C5A880] transition-colors focus:outline-none cursor-pointer"
        >
          JAGADEESH
        </button>

        {/* Right: Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="relative text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#8E8A82] hover:text-[#F5F5F7] transition-colors focus:outline-none cursor-pointer py-2 group"
            >
              <span className={activeSection === link.id ? 'text-[#C5A880]' : ''}>
                {link.label}
              </span>
              {/* Luxury Underline Transition */}
              <span
                className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-[#C5A880] scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100 ${
                  activeSection === link.id ? 'scale-x-100' : ''
                }`}
              />
            </button>
          ))}
        </div>

        {/* Mobile Hamburguer Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#8E8A82] hover:text-[#F5F5F7] focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden fixed top-20 left-0 w-full bg-[#0A0A0A] border-b border-white/5 flex flex-col px-8 py-6 space-y-4 shadow-xl z-30">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="text-left text-xs uppercase tracking-[0.2em] py-3 text-[#8E8A82] hover:text-[#C5A880] border-b border-white/5 last:border-b-0 focus:outline-none cursor-pointer"
            >
              <span className={activeSection === link.id ? 'text-[#C5A880] font-semibold' : ''}>
                {link.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
