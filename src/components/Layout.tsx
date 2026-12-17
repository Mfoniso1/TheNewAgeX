import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const Layout = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen flex flex-col bg-nax-surface text-slate-700">
      {/* Subtle Top Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-emerald-600 z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      <main className="flex-grow pt-18 sm:pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
