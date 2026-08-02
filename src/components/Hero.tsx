/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Terminal, ChevronRight, Activity, Cpu, Server, Check } from 'lucide-react';
import { motion } from 'motion/react';

const BOOT_LOGS = [
  'SYSTEM: Initializing boot protocol v4.06...',
  'NETWORK: Establishing remote socket tunnels...',
  'STORAGE: Mounting persistent DB cloud pools...',
  'COMPILER: Resolving Vite, React 19, Tailwind v4...',
  'COMPILER: Building critical asset bundles [45.2kb]...',
  'OPTIMIZER: Injecting edge-cached static distribution...',
  'COMPILER: SUCCESS. Applet running on port 3000.',
  'MONITOR: Average request latency stable at 8ms.',
  'MONITOR: Total security breaches blocked: 100%',
  'AETHERIS: Fetching active container status... OK',
  'SYSTEM: Waiting for interactive client inputs...'
];

export default function Hero() {
  const [logs, setLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    if (logIndex < BOOT_LOGS.length) {
      const timeout = setTimeout(() => {
        setLogs((prev) => [...prev, BOOT_LOGS[logIndex]]);
        setLogIndex(logIndex + 1);
      }, 400 + Math.random() * 600); // Varied realistic typing delays
      return () => clearTimeout(timeout);
    }
  }, [logIndex]);

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-black">
      {/* Absolute background accent neon glow (Subtle, dark, high contrast) */}
      <div className="absolute top-[25%] left-[20%] w-[350px] h-[350px] rounded-full bg-neon-green/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] rounded-full bg-neon-cyan/5 blur-[150px] pointer-events-none" />

      {/* Background Watermark label from design */}
      <div className="absolute right-[-50px] bottom-[-20px] opacity-[0.03] select-none pointer-events-none hidden xl:block z-0">
        <span className="text-[300px] font-black italic text-white leading-none">FUTURE</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Headline and Narrative Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Version Block / System Status Pill matching Immersive UI */}
            <div className="inline-block px-3 py-1.5 border border-cyber-border bg-cyber-gray/50">
              <span className="text-[10px] font-mono text-neon-green uppercase font-semibold">// Version 4.06_Build</span>
            </div>

            {/* Massive Bold Headline matching Immersive UI */}
            <h1 className="font-display font-black text-4xl sm:text-5xl xl:text-[72px] text-white tracking-tighter leading-[0.9] max-w-2xl uppercase">
              We engineer the <br />
              <span className="text-neon-green text-glow-green">digital future</span> <br />
              of your business.
            </h1>

            {/* Technical description matching Immersive UI border-l-2 */}
            <p className="font-sans text-sm text-cyber-text-muted leading-relaxed max-w-xl border-l-2 border-neon-green pl-6">
              Precision-engineered software solutions for high-stakes digital products. We construct custom, high-speed web ecosystems, iOS/Android mobile architectures, and secure full-stack cloud pipelines with military-grade clean layouts.
            </p>

            {/* Key capability summary flags */}
            <div className="grid grid-cols-3 gap-4 py-2 max-w-md">
              <div className="border border-cyber-border p-3 bg-cyber-gray">
                <div className="font-mono text-[10px] text-cyber-text-muted">CORE_SPEED</div>
                <div className="font-display font-bold text-sm text-neon-green">Sub-50ms</div>
              </div>
              <div className="border border-cyber-border p-3 bg-cyber-gray">
                <div className="font-mono text-[10px] text-cyber-text-muted">SECURITY</div>
                <div className="font-display font-bold text-sm text-neon-cyan">TLS_1.3</div>
              </div>
              <div className="border border-cyber-border p-3 bg-cyber-gray">
                <div className="font-mono text-[10px] text-cyber-text-muted">DEPLOYMENT</div>
                <div className="font-display font-bold text-sm text-white">Edge_CDN</div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href="#calculator"
                className="font-mono text-xs text-black bg-neon-green hover:bg-neon-cyan border border-neon-green hover:border-neon-cyan px-8 py-4 tracking-widest font-bold transition-all text-center flex items-center justify-center space-x-2 shadow-md hover:shadow-cyan-500/10"
                style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 80%, 92% 100%, 0% 100%)' }}
              >
                <span>INIT_PROJECT_ESTIMATE</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#work"
                className="font-mono text-xs text-white bg-black hover:bg-cyber-gray border border-cyber-border hover:border-cyber-border-active px-8 py-4 tracking-widest font-bold transition-all text-center"
              >
                VIEW_SELECTED_WORK
              </a>
            </div>
          </div>

          {/* Code Terminal Simulator Column */}
          <div className="lg:col-span-5">
            <div 
              className="border border-cyber-border bg-cyber-dark/95 shadow-2xl relative overflow-hidden flex flex-col h-[380px]"
              style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 95%, 95% 100%, 0% 100%)' }}
            >
              {/* Terminal Titlebar */}
              <div className="border-b border-cyber-border px-4 py-3 bg-cyber-gray flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-3.5 h-3.5 text-neon-green" />
                  <span className="font-mono text-[10px] tracking-wider text-cyber-text-muted uppercase">
                    NEON_GATE://SYS_COMPILER
                  </span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-500/40" />
                  <span className="w-2 h-2 rounded-full bg-yellow-500/40" />
                  <span className="w-2 h-2 rounded-full bg-green-500/40" />
                </div>
              </div>

              {/* Terminal Workspace body */}
              <div className="p-4 flex-1 overflow-y-auto font-mono text-[10px] text-zinc-400 space-y-2 scanline select-none">
                <div className="text-zinc-500">
                  Last login: {new Date().toLocaleDateString()} on ttys001
                </div>
                
                {logs.map((log, idx) => {
                  let colorClass = 'text-zinc-400';
                  if (log.includes('SYSTEM:')) colorClass = 'text-neon-cyan';
                  if (log.includes('COMPILER: SUCCESS')) colorClass = 'text-neon-green font-semibold';
                  if (log.includes('OK') || log.includes('stable')) colorClass = 'text-neon-green';
                  return (
                    <div key={idx} className={`${colorClass} leading-relaxed`}>
                      <span className="text-neon-green/60 mr-2">&gt;</span> {log}
                    </div>
                  );
                })}

                {/* Blinking cursor */}
                {logIndex < BOOT_LOGS.length ? (
                  <div className="inline-block w-1.5 h-3.5 bg-neon-green ml-1 animate-pulse" />
                ) : (
                  <div className="flex items-center space-x-1 mt-3 pt-3 border-t border-cyber-border/60">
                    <Check className="w-3.5 h-3.5 text-neon-green" />
                    <span className="text-neon-green text-[10px] tracking-wider uppercase font-semibold">
                      READY FOR SECURE BUILD INSTRUCTIONS.
                    </span>
                  </div>
                )}
              </div>

              {/* Terminal footer statistics bar */}
              <div className="border-t border-cyber-border px-4 py-2.5 bg-cyber-gray flex items-center justify-between text-mono text-[9px] text-cyber-text-muted">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center gap-1">
                    <Server className="w-3 h-3 text-neon-green" /> REGION: US-EAST1
                  </span>
                  <span className="flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-neon-cyan" /> CORES: 16
                  </span>
                </div>
                <div>SECURE_SHELL</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
