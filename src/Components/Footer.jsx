import React from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Instagram, Mail, MapPin, Phone, ArrowUpRight, Cpu, Zap } from 'lucide-react';

const FooterLink = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="group flex items-center gap-2 text-zinc-500 hover:text-white transition-all duration-300 text-sm font-medium"
  >
    <span className="relative overflow-hidden">
      {children}
      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[var(--primary-accent,#3b82f6)] translate-x-[-105%] group-hover:translate-x-0 transition-transform duration-300" />
    </span>
    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[var(--primary-accent,#3b82f6)]" />
  </button>
);

const SocialIcon = ({ icon: Icon, link }) => (
  <motion.a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ y: -8, rotate: 8, scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group relative overflow-hidden backdrop-blur-md shadow-lg"
  >
    <div className="absolute inset-0 bg-[var(--primary-accent,#3b82f6)] opacity-0 group-hover:opacity-20 transition-opacity" />
    <Icon size={20} className="text-zinc-400 group-hover:text-white transition-colors relative z-10" />
  </motion.a>
);

const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#050505] pt-32 pb-12 overflow-hidden border-t border-white/10">


      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">

        <div
          className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] blur-[120px] rounded-full opacity-20 animate-pulse"
          style={{ backgroundColor: 'var(--primary-accent, #3b82f6)' }}
        />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">


          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="p-3 rounded-2xl shadow-2xl relative group"
                style={{ backgroundColor: 'var(--primary-accent, #3b82f6)' }}
              >
                <Cpu size={26} className="text-black relative z-10" />
                <div className="absolute inset-0 blur-xl opacity-50 group-hover:opacity-100 transition-opacity rounded-2xl" style={{ backgroundColor: 'var(--primary-accent, #3b82f6)' }} />
              </motion.div>
              <span className="text-3xl font-black text-white tracking-tighter uppercase italic">Adarsh Yadav </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs font-medium border-l-2 border-white/10 pl-4">
              Full Stack Developer specializing in scalable web applications using React, Spring Boot, and modern DevOps tools.
            </p>
            <div className="flex gap-4">
              <SocialIcon
                icon={Github}
                link="https://github.com/Adarsh00002"
              />

              <SocialIcon
                icon={Linkedin}
                link="https://www.linkedin.com/in/adarsh-yadav-654aaa323"
              />



              <SocialIcon
                icon={Instagram}
                link="https://instagram.com/adarshyadav_._"
              />
            </div>
          </div>


          <div className="space-y-8">
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.4em] flex items-center gap-2">
              <span className="w-4 h-[1px] bg-white/20" /> Directory
            </h4>
            <ul className="space-y-5">
              <li><FooterLink onClick={() => scrollToSection('about')}>About Me</FooterLink></li>
              <li><FooterLink onClick={() => scrollToSection('projects')} >Projects</FooterLink></li>
              <li><FooterLink onClick={() => scrollToSection('skills')}>My Skills</FooterLink></li>
              <li><FooterLink onClick={() => scrollToSection('contact')}>Contact Us</FooterLink></li>
            </ul>
          </div>


          <div className="space-y-8">
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.4em] flex items-center gap-2">
              <span className="w-4 h-[1px] bg-white/20" /> Contact
            </h4>
            <ul className="space-y-5">
              <li className="flex items-center gap-4 text-zinc-400 group cursor-pointer">
                <div className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover:border-[var(--primary-accent,#3b82f6)] transition-colors">
                  <Mail size={16} style={{ color: 'var(--primary-accent, #3b82f6)' }} />
                </div>
                <a
                  href="mailto:adarshyadav40889@gmail.com"
                  className="text-sm font-mono group-hover:text-white transition-colors"
                >
                  adarshyadav40889@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-4 text-zinc-400 group">
                <div className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover:border-[var(--primary-accent,#3b82f6)] transition-colors">
                  <Phone size={16} style={{ color: 'var(--primary-accent, #3b82f6)' }} />
                </div>

                <a
                  href="tel:+916386990887"
                  className="text-sm font-mono group-hover:text-white transition-colors"
                >
                  +91 6386990887
                </a>
              </li>
              <li className="flex items-center gap-4 text-zinc-400 group cursor-pointer">
                <div className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover:border-[var(--primary-accent,#3b82f6)] transition-colors">
                  <MapPin size={16} style={{ color: 'var(--primary-accent, #3b82f6)' }} />
                </div>
                <span className="text-sm group-hover:text-white transition-colors">Kanpur, UP, India</span>
              </li>
            </ul>
          </div>


          <motion.div
            whileHover={{ y: -10, rotateX: 5, rotateY: -5 }}
            className="p-8 rounded-[40px] bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-3xl relative overflow-hidden group shadow-2xl"
          >

            <div
              className="absolute -top-10 -right-10 w-32 h-32 blur-[60px] opacity-20 rounded-full"
              style={{ backgroundColor: 'var(--primary-accent, #3b82f6)' }}
            />


            <div className="flex justify-between items-start mb-6">
              <div className="p-3 rounded-2xl bg-black/50 border border-white/10">
                <Zap size={20} style={{ color: 'var(--primary-accent, #3b82f6)' }} />
              </div>


              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">
                  Available
                </span>
              </div>
            </div>


            <h3 className="text-xl font-bold text-white mb-3 tracking-tight italic">
              Open to opportunities 🚀
            </h3>


            <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
              Available for freelance projects, internships, and full-time roles.
              Let’s build something amazing together.
            </p>


            <div className="flex flex-col gap-3">


              <a href="mailto:adarshyadav40889@gmail.com">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.03 }}
                  className="w-full py-3 rounded-2xl bg-white text-black text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-white/20 transition-all"
                >
                  Hire Me
                </motion.button>
              </a>


              <a href="/Adarsh_Resume.pdf" download>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.03 }}
                  className="w-full py-3 rounded-2xl border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-all"
                >
                  Download Resume
                </motion.button>
              </a>


              <a
                href="https://wa.me/6386990887"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.03 }}
                  className="w-full py-3 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-wider hover:bg-green-500/20 transition-all"
                >
                  WhatsApp Chat
                </motion.button>
              </a>

            </div>
          </motion.div>

        </div>

        <div className="flex flex-col items-center gap-2 text-center">

          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.35em] relative">
            © 2026 Adarsh Yadav
            <span className="block h-[1px] w-0 bg-[var(--primary-accent)] mt-1 mx-auto transition-all duration-500 group-hover:w-full" />
          </div>

          <div className="text-[9px] font-mono text-zinc-700 tracking-[0.25em] uppercase hover:text-zinc-400 transition-colors duration-300">
            Designed & Developed by <span className="text-[var(--primary-accent)]">Adarsh Yadav</span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;