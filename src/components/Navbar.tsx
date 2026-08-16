/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Menu, X, Cpu, Radio, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [utcTime, setUtcTime] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Sync clock to real-world continuous time format
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    // Track page scroll to toggle background density
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'SERVICES', href: '#services' },
    { name: 'WORK', href: '#work' },
    { name: 'PROCESS', href: '#process' },
    { name: 'TECHNOLOGY', href: '#technology' },
    { name: 'WHY_US', href: '#why-us' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full h-16 z-40 border-b transition-colors duration-300 ${
        scrolled 
          ? 'bg-black/95 backdrop-blur-md border-cyber-border-active' 
          : 'bg-black border-cyber-border'
      }`}
    >
      <div className="w-full h-full px-6 sm:px-8 flex items-center justify-between">
        {/* Brand logo */}
        <div className="flex items-center space-x-3">
          <div className="w-5 h-5 bg-transparent border-2 border-neon-green"></div>
          <a href="#" className="font-display font-black text-sm tracking-widest text-white uppercase">
            NEON_GATE
          </a>
          {/* <span className="font-mono text-[9px] text-cyber-text-muted border border-cyber-border px-1.5 py-0.5 tracking-tight hidden md:inline-block">
            v4.06_Build
          </span> */}
        </div>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-[10px] text-cyber-text-muted hover:text-neon-cyan tracking-widest uppercase transition-colors relative py-2"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Live system state display (Desktop-only) */}
        <div className="hidden xl:flex items-center space-x-6 font-mono text-[10px] tracking-widest uppercase">
          <div className="flex items-center space-x-2 border-r border-cyber-border pr-6">
            <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
            <span className="text-cyber-text-muted">System:</span> <span className="text-neon-green">LIVE</span>
          </div>
          
          {/* <div className="flex items-center space-x-2 border-r border-cyber-border pr-6">
            <Cpu className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
            <span className="text-cyber-text-muted">MEM: <span className="text-white">3.4GB / 16.0GB</span></span>
          </div> */}

          <div className="text-neon-green tracking-tight font-mono text-[10px]">
            {utcTime || 'SYNCHRONIZING_TIME_CLOCK...'}
          </div>
        </div>

        {/* Right CTA / Action */}
        <div className="hidden lg:flex items-center">
          <a 
            href="#Contact"
            className="px-4 py-1.5 border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black font-mono text-[10px] tracking-widest uppercase transition-all duration-300 cursor-none"
          >
            Initialize Project
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center space-x-3">
          <a 
            href="#calculator"
            className="font-mono text-[10px] text-black bg-neon-green px-3 py-1.5 tracking-wider font-bold"
          >
            EST_PROJECT
          </a>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 border border-cyber-border text-white hover:text-neon-green hover:border-neon-green"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black border-t border-cyber-border-active px-4 py-6 space-y-6"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono text-sm text-cyber-text-muted hover:text-neon-green tracking-wider transition-colors py-1"
                >
                  &gt; {link.name}
                </a>
              ))}
            </div>

            {/* Live mobile stats */}
            <div className="border-t border-cyber-border pt-4 space-y-3">
              <div className="flex items-center justify-between font-mono text-[10px] text-cyber-text-muted">
                <span className="flex items-center gap-1">
                  <Radio className="w-3 h-3 text-neon-green animate-pulse" /> CORE_PING
                </span>
                <span className="text-white">OK (4ms)</span>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] text-cyber-text-muted">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-neon-cyan" /> SECURITY
                </span>
                <span className="text-white">ENCRYPT_TLS_1.3</span>
              </div>
              <div className="text-center font-mono text-[10px] text-neon-green pt-2 border-t border-cyber-border-active">
                {utcTime}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
