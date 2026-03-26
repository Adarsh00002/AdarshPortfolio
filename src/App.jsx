import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';


import UltraHeroGlow from './Components/HeroSection';
import AboutNexusCluster from './Components/About';
import SkillsSection from './Components/SkillsSection';
import FeatureProjects from './Components/FeatureProjects';
import ContactNexusPremium from './Components/ContactUs';
import LiquidDock from './Components/Navbar';
import Footer from './Components/Footer';
import EducationSection from './Components/EducationSection';
import { Toaster } from 'react-hot-toast';


const NeonStarField = () => {
  const [stars, setStars] = useState([]);
  const colors = ["#3b82f6", "#a855f7", "#06b6d4", "#22d3ee"];

  useEffect(() => {
    const newStars = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100 + "%",
      y: Math.random() * 100 + "%",
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 5,
      size: Math.random() * 2 + 1,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: star.x,
            top: star.y,
            width: star.size,
            height: star.size,
            backgroundColor: star.color,
            boxShadow: `0 0 15px ${star.color}, 0 0 30px ${star.color}88`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.8, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};


const AuroraCard = ({ children }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const spotlight = useTransform(
    [mouseX, mouseY],
    ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, var(--primary-accent), transparent 80%)`
  );

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className="group relative w-full rounded-[45px] p-[2.5px] overflow-visible"
    >
      <div className="absolute inset-0 rounded-[45px] bg-gradient-to-r from-white/10 to-transparent opacity-20 group-hover:opacity-100 transition-opacity duration-500 blur-[1px] dynamic-bg" />
      <div className="absolute inset-0 rounded-[45px] opacity-0 group-hover:opacity-40 transition-opacity duration-700 blur-2xl dynamic-bg" />

      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[45px] opacity-0 transition duration-500 group-hover:opacity-20"
        style={{ background: spotlight }}
      />

      <div className="relative rounded-[43px] bg-[#030303]/95 backdrop-blur-3xl px-6 py-10 md:px-14 md:py-16 border border-white/10 shadow-[0_0_50px_-12px_rgba(0,0,0,0.8)]">
        {children}
      </div>
    </motion.div>
  );
};

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (

    <>
      <Toaster />

      <div className="text-white selection:bg-blue-500/40 min-h-screen relative overflow-x-hidden transition-colors duration-700" style={{ backgroundColor: 'var(--site-bg, #010101)' }}>

        <NeonStarField />
        <div className="fixed inset-0 z-0 opacity-5 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff22_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>


        <motion.div
          style={{ scaleX, backgroundColor: 'var(--primary-accent)' }}
          className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[1000] shadow-[0_0_20px_var(--primary-accent)] transition-colors duration-500"
        />

        <div className="fixed bottom-8 inset-x-0 z-[100] flex justify-center">
          <LiquidDock />
        </div>

        <main className="relative z-10 flex flex-col items-center">
          <section id="home" className="h-screen w-full flex items-center justify-center">
            <UltraHeroGlow />
          </section>

          <div className="w-full max-w-7xl px-4 md:px-8 space-y-40 overflow-hidden mt-30" >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              id="about"
            >
              <AuroraCard><AboutNexusCluster /></AuroraCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              id="skills"
            >
              <AuroraCard><SkillsSection /></AuroraCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              id="projects"
            >
              <AuroraCard><FeatureProjects /></AuroraCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              id="education"
            >
              <AuroraCard><EducationSection /></AuroraCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              id="contact"
            >
              <AuroraCard> <ContactNexusPremium /> </AuroraCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              id="footer"
            >
              <AuroraCard> <Footer /> </AuroraCard>
            </motion.div>
          </div>


        </main>


      </div>
    </>
  );

}

export default App;