/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Flame, ServerCrash, Cpu } from 'lucide-react';
import { WHY_US_REASONS } from '../data';

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 bg-black border-t border-cyber-border-active">
      {/* Background neon dots */}
      <div className="absolute bottom-[20%] right-[5%] w-[300px] h-[300px] rounded-full bg-neon-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Labeled Section Header */}
        <div className="border-b border-cyber-border pb-10 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            {/* <div className="font-mono text-xs text-neon-green tracking-widest uppercase">
              [AGENCY_STRENGTHS_METRICS]
            </div> */}
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Why Corporate Partners Choose Us
            </h2>
          </div>
          {/* <div className="font-mono text-[11px] text-cyber-text-muted max-w-xs leading-relaxed text-left">
            We operate at the nexus of modern engineering and visual prestige. Here is our continuous live performance index.
          </div> */}
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Big Highlight Box: Extreme Performance */}
          <div 
            className="lg:col-span-8 border border-cyber-border bg-cyber-dark/80 p-8 flex flex-col justify-between text-left relative group hover:border-neon-green transition-all duration-300"
            style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 95%, 95% 100%, 0% 100%)' }}
          >
            <div>
              <div className="flex items-center space-x-2 font-mono text-[10px] text-neon-green mb-6">
                <Flame className="w-4 h-4 animate-pulse" />
                <span>BENCHMARK_SCORE: COMPILER_SPEED_OPT</span>
              </div>

              <div className="flex items-baseline space-x-4 mb-4">
                <span className="font-display font-bold text-6xl sm:text-7xl lg:text-8xl text-white tracking-tighter text-glow-green">
                  100%
                </span>
                <span className="font-mono text-xs text-cyber-text-muted uppercase">LIGHTHOUSE SCORE TARGET</span>
              </div>

              <h3 className="font-display font-semibold text-xl text-white mb-4">
                Absolute Digital Speed Domination
              </h3>

              <p className="font-sans text-xs sm:text-sm text-cyber-text-muted leading-relaxed max-w-2xl mb-8">
                Every line of code is handwritten for absolute performance. We do not tolerate visual bloat, bulky UI libraries, or slow legacy scripts. Our systems load under 150ms globally, locking in higher search ranking gains and maximizing user retention.
              </p>
            </div>

            <div className="border-t border-cyber-border-active pt-4 flex flex-wrap items-center justify-between font-mono text-[10px] text-cyber-text-muted gap-2">
              <span>AVG_TIME_TO_INTERACTIVE: 0.12s</span>
              {/* <span className="text-neon-green">STATUS: COMPILER_MAX_VELOCITY</span> */}
            </div>
          </div>

          {/* Small Box: High Concurrency reliability */}
          <div 
            className="lg:col-span-4 border border-cyber-border bg-cyber-dark/80 p-6 flex flex-col justify-between text-left hover:border-neon-cyan transition-all duration-300"
            style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 90%, 90% 100%, 0% 100%)' }}
          >
            <div>
              <div className="flex items-center space-x-2 font-mono text-[10px] text-neon-cyan mb-6">
                <ServerCrash className="w-4 h-4" />
                <span>SYS_STABILITY_MONITOR</span>
              </div>

              <div className="mb-4">
                <span className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
                  99.999%
                </span>
                <span className="font-mono text-[9px] text-cyber-text-muted block mt-1">Uptime SLA Guaranteed</span>
              </div>

              <h4 className="font-display font-semibold text-md text-white mb-3">
                High Concurrency Load Balancers
              </h4>

              <p className="font-sans text-xs text-cyber-text-muted leading-relaxed">
                We design server routing, data streaming, and database query pools that comfortably manage millions of continuous operations.
              </p>
            </div>

            <div className="border-t border-cyber-border-active pt-4 font-mono text-[9px] text-cyber-text-muted">
              CONCURRENCY_TEST: <span className="text-neon-cyan">PASS (2M req/m)</span>
            </div>
          </div>

          {/* Small Box: Tactical UI aesthetics */}
          <div 
            className="lg:col-span-4 border border-cyber-border bg-cyber-dark/80 p-6 flex flex-col justify-between text-left hover:border-neon-cyan transition-all duration-300"
            style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 90%, 90% 100%, 0% 100%)' }}
          >
            <div>
              <div className="flex items-center space-x-2 font-mono text-[10px] text-neon-cyan mb-6">
                <Cpu className="w-4 h-4" />
                <span>AESTHETIC_SYSTEM</span>
              </div>

              <div className="mb-4">
                <span className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
                  ZERO
                </span>
                <span className="font-mono text-[9px] text-cyber-text-muted block mt-1">SaaS Template Packages Used</span>
              </div>

              <h4 className="font-display font-semibold text-md text-white mb-3">
                Handcrafted Bespoke Frontends
              </h4>

              <p className="font-sans text-xs text-cyber-text-muted leading-relaxed">
                We craft beautiful custom layouts, precise pixel grid scales, and tailored display typography that define high-end brands.
              </p>
            </div>

            <div className="border-t border-cyber-border-active pt-4 font-mono text-[9px] text-cyber-text-muted">
              GRID_PRECISION: <span className="text-neon-cyan">100% VECTOR_ACCURATE</span>
            </div>
          </div>

          {/* Big Box: Cryptographic Integrity & Compliance */}
          <div 
            className="lg:col-span-8 border border-cyber-border bg-cyber-dark/80 p-8 flex flex-col justify-between text-left hover:border-neon-green transition-all duration-300"
            style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 95%, 95% 100%, 0% 100%)' }}
          >
            <div>
              <div className="flex items-center space-x-2 font-mono text-[10px] text-neon-green mb-6">
                <ShieldCheck className="w-4 h-4" />
                <span>COMPLIANCE_ENCRYPTION_SHEET</span>
              </div>

              <div className="flex items-baseline space-x-4 mb-4">
                <span className="font-display font-bold text-5xl sm:text-6xl text-white tracking-tighter">
                  AES-256
                </span>
                <span className="font-mono text-xs text-cyber-text-muted uppercase">Data Payload Safeguards</span>
              </div>

              <h3 className="font-display font-semibold text-lg text-white mb-4">
                Enterprise Shielding & Private APIs
              </h3>

              <p className="font-sans text-xs text-cyber-text-muted leading-relaxed max-w-xl">
                We build on a full-stack architecture with server-side proxy routes to shield sensitive API tokens. Secure OAuth connections, cryptographically signed cookies, rate limiters, and DDoS shields protect your brand from security breach events.
              </p>
            </div>

            <div className="border-t border-cyber-border-active pt-4 flex items-center justify-between font-mono text-[10px] text-cyber-text-muted">
              <span>PENETRATION_BENCHMARK: 0.00% FAILURES</span>
              <span className="text-neon-green">TLS_1.3_VERIFIED</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
