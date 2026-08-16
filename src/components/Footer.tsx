/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black border-t border-cyber-border-active py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-cyber-border pb-10 mb-8">

          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="font-display font-bold text-xl text-white tracking-wider">
              <span className="text-neon-green">NEON</span> GATE
            </div>

            <p className="font-mono text-[10px] text-cyber-text-muted mt-3 leading-relaxed max-w-sm">
              We build modern digital experiences, websites, and creative solutions
              designed to help businesses grow.
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start">
            <div className="font-mono text-[9px] text-neon-green tracking-widest mb-4">
              [CONTACT_NODE]
            </div>

            <div className="space-y-3">

              <a
                href="mailto:your@email.com"
                className="flex items-center gap-2 font-mono text-[10px] text-cyber-text-muted hover:text-neon-green transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-neon-green" />
                your@email.com
              </a>

              <a
                href="tel:+919999999999"
                className="flex items-center gap-2 font-mono text-[10px] text-cyber-text-muted hover:text-neon-green transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-neon-green" />
                +91 99999 99999
              </a>

            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col items-center md:items-start">
            <div className="font-mono text-[9px] text-neon-green tracking-widest mb-4">
              [NAVIGATION]
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-3 font-mono text-[10px] text-cyber-text-muted">

              <a
                href="#services"
                className="hover:text-neon-green transition-colors"
              >
                [SERVICES]
              </a>

              <a
                href="#work"
                className="hover:text-neon-green transition-colors"
              >
                [OUR_WORK]
              </a>

              <a
                href="#process"
                className="hover:text-neon-green transition-colors"
              >
                [PROCESS]
              </a>

              <a
                href="#technology"
                className="hover:text-neon-cyan transition-colors"
              >
                [TECHNOLOGY]
              </a>

              <a
                href="#why-us"
                className="hover:text-neon-cyan transition-colors"
              >
                [WHY_US]
              </a>

              <a
                href="#contact"
                className="hover:text-neon-green transition-colors"
              >
                [CONTACT]
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">

          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="font-mono text-[9px] text-cyber-text-muted uppercase tracking-tight">
              © {new Date().getFullYear()} NEON GATE. ALL RIGHTS RESERVED.
            </p>

            <p className="font-mono text-[8px] text-zinc-600 mt-1">
              DIGITAL EXPERIENCES // BUILT WITH PRECISION
            </p>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2 font-mono text-[9px] text-neon-green">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
            AVAILABLE_FOR_NEW_PROJECTS
          </div>

          {/* Scroll to Top */}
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