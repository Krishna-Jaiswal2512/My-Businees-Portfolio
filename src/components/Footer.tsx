/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Terminal, Shield, ArrowUp } from 'lucide-react';

export default function Footer() {
  const [ramValue, setRamValue] = useState('3.42');
  const [cpuValue, setCpuValue] = useState('11.4');

  useEffect(() => {
    // Generate subtle dynamic fluctuations to look active
    const interval = setInterval(() => {
      setRamValue((3.4 + Math.random() * 0.1).toFixed(2));
      setCpuValue((8.0 + Math.random() * 6.5).toFixed(1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black border-t border-cyber-border-active py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Dynamic monitoring row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center border-b border-cyber-border pb-8 mb-8 text-left font-mono text-[10px] text-cyber-text-muted">
          
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-neon-green" />
            <span>CORE_NODES: <span className="text-white font-bold">12/12 ONLINE</span></span>
          </div>

          <div className="flex items-center space-x-4">
            <span>MEM_RAM: <span className="text-white font-bold">{ramValue}GB / 16GB</span></span>
            <span>ENG_CPU: <span className="text-neon-cyan font-bold">{cpuValue}%</span></span>
            <span>SWAP: <span className="text-zinc-600">0B</span></span>
          </div>

          <div className="flex md:justify-end items-center space-x-1.5">
            <Shield className="w-3.5 h-3.5 text-neon-green" />
            <span className="text-neon-green text-[9px] border border-neon-green/30 px-2 py-0.2 bg-neon-green/5 font-semibold">
              TLS_1.3_VERIFIED_ENCRYP_TLS
            </span>
          </div>

        </div>

        {/* Horizontal skills ticker row matching Immersive UI */}
        <div className="border-b border-cyber-border pb-6 mb-6 overflow-hidden hidden sm:block">
          <div className="flex justify-between items-center whitespace-nowrap text-[10px] font-mono text-zinc-600 uppercase select-none">
            <div className="flex space-x-8">
              <span className="text-neon-cyan">[ REACT ]</span>
              <span>TYPESCRIPT</span>
              <span className="text-neon-green">[ NEXT.JS ]</span>
              <span>GO_LANG</span>
              <span>KUBERNETES</span>
              <span className="text-neon-cyan">[ SWIFT ]</span>
              <span>KOTLIN</span>
              <span>GRAPHQL</span>
              <span className="text-neon-green">[ RUST ]</span>
              <span>POSTGRESQL</span>
              <span>DOCKER</span>
              <span className="text-neon-cyan">[ AWS ]</span>
            </div>
            <div className="text-[9px] text-zinc-500 font-mono">
              AUTH: 4482-119-9X
            </div>
          </div>
        </div>

        {/* Brand details and copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo brand info */}
          <div className="text-center md:text-left">
            <div className="font-display font-bold text-md text-white tracking-wider">
              <span className="text-neon-green">NEON</span> GATE
            </div>
            <p className="font-mono text-[9px] text-cyber-text-muted mt-1 uppercase tracking-tight">
              AETHERIS GLOBAL ENGINEERING STAGING INC © {new Date().getFullYear()}
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-[10px] text-cyber-text-muted">
            <a href="#services" className="hover:text-neon-green transition-colors">[SERVICES_CORE]</a>
            <a href="#work" className="hover:text-neon-green transition-colors">[SELECTED_WORK]</a>
            <a href="#process" className="hover:text-neon-green transition-colors">[BUILD_PIPELINE]</a>
            <a href="#technology" className="hover:text-neon-cyan transition-colors">[TECH_INDEX]</a>
            <a href="#why-us" className="hover:text-neon-cyan transition-colors">[STRENGTHS]</a>
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="p-3 border border-cyber-border text-cyber-text-muted hover:text-neon-green hover:border-neon-green transition-all"
            title="SCROLL_TO_TOP"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>

      </div>
    </footer>
  );
}
