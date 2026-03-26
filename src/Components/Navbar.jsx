import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Home, User, GraduationCap, Code2, FolderKanban, Mail, Sparkles
} from 'lucide-react';
import { useTheme } from './ThemeContext';


const NavIcon = ({ icon: Icon, active, onClick, color }) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.9 }}
      className="p-3 md:p-4 rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-300"
      style={{
        backgroundColor: active ? '#ffffff' : 'rgba(255,255,255,0.05)',
        border: `2px solid ${active ? color : 'transparent'}`,
        boxShadow: active ? `0 0 20px ${color}66` : 'none'
      }}
    >
      <Icon
        size={20}
        style={{ color: active ? '#000000' : '#a1a1aa' }}
      />
    </motion.button>
  );
};

const LiquidDock = () => {
  const [active, setActive] = useState('home');


  const { theme, toggleTheme, themes } = useTheme();
  const currentTheme = themes[theme];

  const navLinks = [
    { id: 'home', icon: Home },
    { id: 'about', icon: User },
    { id: 'skills', icon: Code2 },
    { id: 'projects', icon: FolderKanban },
    { id: 'education', icon: GraduationCap },
    { id: 'contact', icon: Mail },
  ];

  useEffect(() => {
    const handleScroll = () => {
      let current = active;

      navLinks.forEach((link) => {
        const section = document.getElementById(link.id);

        if (section) {
          const rect = section.getBoundingClientRect();

          if (rect.top <= 150 && rect.bottom >= 150) {
            current = link.id;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [active]);

  const scrollToSection = (id) => {
    setActive(id);
    const el = document.getElementById(id);

    if (el) {
      window.scrollTo({
        top: el.offsetTop - 60,
        behavior: 'auto'
      });

      setTimeout(() => {
        window.scrollBy({
          top: 1,
          behavior: 'smooth'
        });
      }, 10);
    }
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] flex justify-center">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-2 md:gap-3 backdrop-blur-sm rounded-full"
      >
        {navLinks.map((link) => (
          <NavIcon
            key={link.id}
            icon={link.icon}
            color={currentTheme?.primary}
            active={active === link.id}
            onClick={() => scrollToSection(link.id)}
          />
        ))}

        <div className="w-[1px] h-6 bg-white/10 mx-1" />

        <motion.button
          onClick={toggleTheme}
          whileHover={{ rotate: 180 }}
          whileTap={{ scale: 0.8 }}
          style={{ backgroundColor: currentTheme?.primary }}
          className="p-3 md:p-4 rounded-xl md:rounded-2xl text-black flex items-center justify-center"
        >
          <Sparkles size={20} />
        </motion.button>
      </motion.div>
    </div>
  );
};

export default LiquidDock;