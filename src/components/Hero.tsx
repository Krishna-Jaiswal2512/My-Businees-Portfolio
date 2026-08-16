/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-black">

      {/* Background neon glows */}
      <div className="absolute top-[25%] left-[20%] w-[350px] h-[350px] rounded-full bg-neon-green/5 blur-[120px] pointer-events-none" />

      <div className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] rounded-full bg-neon-cyan/5 blur-[150px] pointer-events-none" />

      {/* Background watermark */}
      <div className="absolute right-[-50px] bottom-[-20px] opacity-[0.03] select-none pointer-events-none hidden xl:block z-0">
        <span className="text-[300px] font-black italic text-white leading-none">
          FUTURE
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* =========================================================
              LEFT SIDE — HERO CONTENT
          ========================================================= */}

          <div className="lg:col-span-7 space-y-8">

            {/* Main headline */}
            <h1 className="font-display font-black text-4xl sm:text-5xl xl:text-[72px] text-white tracking-tighter leading-[0.9] max-w-2xl uppercase">
              We engineer the <br />

              <span className="text-neon-green text-glow-green">
                digital future
              </span>

              <br />

              of your business.
            </h1>

            {/* Client-friendly description */}
            <p className="font-sans text-sm text-cyber-text-muted leading-relaxed max-w-xl border-l-2 border-neon-green pl-6">
              We build custom Android, iOS, and web applications for businesses
              — from the initial idea and design to development, testing, and
              final launch.
            </p>

            {/* =========================================================
                CLIENT-FRIENDLY SERVICE HIGHLIGHTS
            ========================================================= */}

            <div className="grid grid-cols-3 gap-3 sm:gap-4 py-2 max-w-md">

              {/* Platform */}
              <div className="border border-cyber-border p-3 sm:p-4 bg-cyber-gray hover:border-neon-green transition-colors duration-300">

                <div className="font-mono text-[9px] sm:text-[10px] text-cyber-text-muted tracking-wider">
                  PLATFORM
                </div>

                <div className="font-display font-bold text-xs sm:text-sm text-neon-green mt-1">
                  Android + iOS
                </div>

              </div>

              {/* Design */}
              <div className="border border-cyber-border p-3 sm:p-4 bg-cyber-gray hover:border-neon-cyan transition-colors duration-300">

                <div className="font-mono text-[9px] sm:text-[10px] text-cyber-text-muted tracking-wider">
                  DESIGN
                </div>

                <div className="font-display font-bold text-xs sm:text-sm text-neon-cyan mt-1">
                  Custom UI/UX
                </div>

              </div>

              {/* Delivery */}
              <div className="border border-cyber-border p-3 sm:p-4 bg-cyber-gray hover:border-white transition-colors duration-300">

                <div className="font-mono text-[9px] sm:text-[10px] text-cyber-text-muted tracking-wider">
                  DELIVERY
                </div>

                <div className="font-display font-bold text-xs sm:text-sm text-white mt-1 leading-tight">
                  App + Play
                </div>

              </div>

            </div>

            {/* =========================================================
                CTA BUTTONS
            ========================================================= */}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">

              {/* Contact */}
              <a
                href="#contact"
                className="font-mono text-xs text-black bg-neon-green hover:bg-neon-cyan border border-neon-green hover:border-neon-cyan px-8 py-4 tracking-widest font-bold transition-all text-center flex items-center justify-center space-x-2 shadow-md hover:shadow-cyan-500/10"
                style={{
                  clipPath:
                    'polygon(0% 0%, 100% 0%, 100% 80%, 92% 100%, 0% 100%)'
                }}
              >
                <span>CONTACT_US</span>

                <ChevronRight className="w-4 h-4" />
              </a>

              {/* Work */}
              <a
                href="#work"
                className="font-mono text-xs text-white bg-black hover:bg-cyber-gray border border-cyber-border hover:border-cyber-border-active px-8 py-4 tracking-widest font-bold transition-all text-center"
              >
                VIEW_SELECTED_WORK
              </a>

            </div>

          </div>


          {/* =========================================================
              RIGHT SIDE — PROJECT IMAGE
          ========================================================= */}

          <div className="lg:col-span-5">

            <div
              className="relative w-full h-[380px] sm:h-[420px] lg:h-[460px] overflow-hidden border border-cyber-border bg-cyber-dark/80 shadow-2xl group"
              style={{
                clipPath:
                  'polygon(0% 0%, 100% 0%, 100% 95%, 95% 100%, 0% 100%)'
              }}
            >

              {/* Subtle scanline effect */}
              <div className="absolute inset-0 scanline pointer-events-none z-20 opacity-20" />

              {/* Neon glow behind image */}
              <div className="absolute inset-0 bg-neon-green/5 blur-2xl scale-90 pointer-events-none" />

              {/* Project image */}
              <img
                src="../src/Right_Image.jfif"
                alt="Mobile application developed by Neon Gate"
                className="relative z-10 w-full h-full object-contain p-4 sm:p-6 transition-transform duration-700 group-hover:scale-[1.03]"
              />

              {/* Top label */}
              <div className="absolute top-4 left-4 z-30 flex items-center gap-2">

                <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />

                <span className="font-mono text-[9px] tracking-widest text-neon-green uppercase">
                  SELECTED_APP_PREVIEW
                </span>

              </div>

              {/* Bottom information bar */}
              <div className="absolute bottom-0 left-0 right-0 z-30 border-t border-cyber-border bg-black/90 backdrop-blur-sm px-4 py-3">

                <div className="flex items-center justify-between gap-4">

                  <div>
                    <div className="font-mono text-[9px] text-cyber-text-muted tracking-widest uppercase">
                      APPLICATION_TYPE
                    </div>

                    <div className="font-display text-xs sm:text-sm font-bold text-white mt-1">
                      Custom Mobile Application
                    </div>
                  </div>

                  <div className="text-right">

                    <div className="font-mono text-[9px] text-cyber-text-muted tracking-widest uppercase">
                      PLATFORM
                    </div>

                    <div className="font-mono text-[10px] text-neon-cyan mt-1">
                      ANDROID • IOS
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}