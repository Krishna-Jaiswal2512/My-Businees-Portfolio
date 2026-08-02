/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { Send, Terminal, ShieldAlert, Cpu, Sparkles } from 'lucide-react';

export default function Contact({ lockedConfig }: { lockedConfig?: string }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [errorLog, setErrorLog] = useState<string | null>(null);

  const handleSubmitInquiry = (e: FormEvent) => {
    e.preventDefault();
    setErrorLog(null);

    if (!formData.name || !formData.email || !formData.message) {
      setErrorLog('COMPILER_ERROR: Required parameters [NAME, EMAIL, MESSAGE] cannot be null.');
      return;
    }

    setIsSubmitting(true);

    // Simulate database secure transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setHasSubmitted(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 bg-black border-t border-cyber-border-active">
      <div className="absolute bottom-[10%] left-[20%] w-[350px] h-[350px] rounded-full bg-neon-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Labeled Section Header */}
        <div className="border-b border-cyber-border pb-10 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="font-mono text-xs text-neon-cyan tracking-widest uppercase">
              [TRANSMIT_SECURE_INQUIRY]
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Initiate System Ingress
            </h2>
          </div>
          <div className="font-mono text-[11px] text-cyber-text-muted max-w-xs leading-relaxed text-left">
            Establish a secure socket connection with our design and development crew to launch your digital future product.
          </div>
        </div>

        {/* Master dual panel setup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left panel: Form fields (7 cols wide) */}
          <div className="lg:col-span-7 border border-cyber-border bg-cyber-dark/40 p-6 sm:p-8 text-left" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 97%, 97% 100%, 0% 100%)' }}>
            
            {hasSubmitted ? (
              <div className="space-y-6 py-12 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 border border-neon-green bg-neon-green/5 text-neon-green flex items-center justify-center animate-bounce rounded-none">
                  <Sparkles className="w-8 h-8" />
                </div>
                
                <h3 className="font-display font-bold text-2xl text-white">
                  Transmission Compiled Successfully!
                </h3>
                
                <p className="font-mono text-xs text-cyber-text-muted max-w-md leading-relaxed">
                  [SUCCESS] Secure packet broadcast has been compiled and routed to active developers. We will contact your node within 12 standard business hours.
                </p>

                <button
                  onClick={() => setHasSubmitted(false)}
                  className="font-mono text-[10px] text-neon-green border border-neon-green/40 px-6 py-2.5 bg-black hover:border-neon-green"
                >
                  &gt; TRANSMIT_ANOTHER_PACKET
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-6">
                
                {/* Visual logs status for form validation errors */}
                {errorLog && (
                  <div className="border border-red-500/30 bg-red-500/5 p-4 font-mono text-[10px] text-red-400 flex items-center space-x-2">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{errorLog}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-cyber-text-muted uppercase tracking-widest block">
                      NODE_IDENTIFIER_NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Satoshi Nakamoto"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-black border border-cyber-border focus:border-neon-green px-4 py-3 font-mono text-xs text-white outline-none transition-colors"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-cyber-text-muted uppercase tracking-widest block">
                      SECURE_EMAIL_ENDPOINT *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. address@endpoint.io"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-black border border-cyber-border focus:border-neon-green px-4 py-3 font-mono text-xs text-white outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Company field */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-cyber-text-muted uppercase tracking-widest block">
                      CORPORATE_ENTITY
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Axiom Automation"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-black border border-cyber-border focus:border-neon-green px-4 py-3 font-mono text-xs text-white outline-none transition-colors"
                    />
                  </div>

                  {/* Subject placeholder text */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-cyber-text-muted uppercase tracking-widest block">
                      TRANSMISSION_PROTOCOL
                    </label>
                    <div className="w-full bg-cyber-gray border border-cyber-border px-4 py-3 font-mono text-xs text-zinc-500">
                      TLS_ENCRYPTED_INQUIRY
                    </div>
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label className="font-mono text-[10px] text-cyber-text-muted uppercase tracking-widest block">
                    PROJECT_DESCRIPTION_&_INSTRUCTIONS *
                    {lockedConfig && <span className="text-neon-cyan ml-1">[LOCKED_EST_AUTO_APPENDED]</span>}
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Provide depth about your goals, timing limits, and design expectations..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-black border border-cyber-border focus:border-neon-green px-4 py-3 font-mono text-xs text-white outline-none transition-colors resize-none"
                  />
                </div>

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="font-mono text-xs text-black bg-neon-green hover:bg-neon-cyan disabled:bg-zinc-800 disabled:text-zinc-500 disabled:border-zinc-800 px-8 py-4 tracking-widest font-bold transition-all relative flex items-center justify-center space-x-2"
                  style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 80%, 93% 100%, 0% 100%)' }}
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'TRANSMITTING_PACKET...' : 'EXECUTE_SECURE_TRANSMIT'}</span>
                </button>

              </form>
            )}

          </div>

          {/* Right panel: Active estimate parameters summary block (5 cols wide) */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-cyber-border bg-black p-6 relative overflow-hidden" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 95%, 95% 100%, 0% 100%)' }}>
            <div className="scanline absolute inset-0 pointer-events-none" />
            
            <div className="space-y-6 text-left">
              
              {/* Compiler Header */}
              <div className="flex items-center justify-between border-b border-cyber-border pb-4 font-mono text-[10px] text-cyber-text-muted">
                <span className="flex items-center gap-1">
                  <Terminal className="w-4 h-4 text-neon-cyan" /> TERMINAL_STATE_MONITOR
                </span>
                <span>SEC_ENCRYPT</span>
              </div>

              {lockedConfig ? (
                <div className="space-y-4">
                  <div className="font-mono text-[9px] text-neon-green uppercase tracking-wide">
                    &gt; ACTIVE_CALCULATOR_PROFILE_LOCKED
                  </div>
                  
                  <div className="border border-neon-cyan/40 bg-neon-cyan/5 p-4 font-mono text-[10px] text-zinc-300 space-y-2">
                    {lockedConfig.split('\n').map((line, idx) => (
                      <div key={idx} className="leading-relaxed">
                        {line}
                      </div>
                    ))}
                  </div>

                  <p className="font-sans text-[11px] text-cyber-text-muted leading-relaxed">
                    This specification payload will be cryptographically attached to your submission when you execute the transmit button.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="font-mono text-[9px] text-zinc-600 uppercase tracking-wide">
                    &gt; ACTIVE_CALCULATOR_PROFILE_LOCKED
                  </div>

                  <div className="border border-cyber-border p-5 text-center font-mono text-[10px] text-cyber-text-muted leading-relaxed">
                    [MONITOR] No interactive estimates compiled. <br />
                    <span className="text-neon-green">Lock an estimate in the calculator above</span> to auto-append technical parameters here.
                  </div>

                  <p className="font-sans text-[11px] text-cyber-text-muted leading-relaxed">
                    Establishing a customized budget configuration helps our dev-leads analyze core hosting pipelines and software sizing limits instantly.
                  </p>
                </div>
              )}

              <div className="border border-cyber-border-active p-4 bg-cyber-gray">
                <div className="flex items-center space-x-2 font-mono text-[10px] text-white font-bold mb-2">
                  <Cpu className="w-4 h-4 text-neon-green animate-pulse" />
                  <span>NEON_GATE_PGP_KEY</span>
                </div>
                <div className="font-mono text-[8px] text-cyber-text-muted break-all">
                  -----BEGIN PGP PUBLIC KEY BLOCK-----<br />
                  mQINBFT0X+gBEADv1i80Z...<br />
                  aXNfZGV2X3M3aGlsdnhreDJ3...<br />
                  -----END PGP PUBLIC KEY BLOCK-----
                </div>
              </div>

            </div>

            <div className="pt-6 border-t border-cyber-border mt-6 text-left font-mono text-[9px] text-cyber-text-muted">
              AUTHENTICATION: <span className="text-neon-cyan font-bold">NODE_SSL_VERIFIED_CONNECT</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
