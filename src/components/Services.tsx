/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Terminal, Shield, ArrowUpRight, Cpu, Layers, HardDrive } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { ServiceItem } from '../types';

export default function Services() {
  const [activeService, setActiveService] = useState<ServiceItem>(SERVICES_DATA[0]);
  const [logTriggerCount, setLogTriggerCount] = useState(0);

  const handleServiceSelect = (service: ServiceItem) => {
    setActiveService(service);
    setLogTriggerCount(prev => prev + 1); // Triggers re-render for terminal typing animation
  };

  // Helper icons for categories
  const getIcon = (id: string) => {
    switch (id) {
      case 'custom-web': return <Layers className="w-5 h-5 text-neon-green" />;
      case 'web-apps': return <Cpu className="w-5 h-5 text-neon-cyan" />;
      case 'mobile-apps': return <Cpu className="w-5 h-5 text-neon-green" />;
      case 'backend-apis': return <HardDrive className="w-5 h-5 text-neon-cyan" />;
      case 'ui-ux-design': return <Shield className="w-5 h-5 text-neon-green" />;
      default: return <Terminal className="w-5 h-5 text-neon-green" />;
    }
  };

  return (
    <section id="services" className="relative py-24 bg-black border-t border-cyber-border-active">
      <div className="absolute top-[10%] right-[5%] w-[300px] h-[300px] rounded-full bg-neon-green/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Labeled Section Header */}
        <div className="border-b border-cyber-border pb-10 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            {/* <div className="font-mono text-xs text-neon-green tracking-widest uppercase">
              [SYSTEM_CAPABILITIES_PORTFOLIO]
            </div> */}
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Modular Engineering Services
            </h2>
          </div>
          {/* <div className="font-mono text-[11px] text-cyber-text-muted max-w-xs leading-relaxed">
            We operate as a high-density tactical digital development team. Select any framework focus to view technical specifications.
          </div> */}
        </div>

        {/* Master layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Services list column (8 cols wide on desktop) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES_DATA.map((service) => {
              const isActive = activeService.id === service.id;
              return (
                <div
                  key={service.id}
                  onClick={() => handleServiceSelect(service)}
                  className={`border p-6 bg-cyber-dark/80 transition-all duration-300 text-left relative group select-none ${
                    isActive 
                      ? 'border-glow-green border-neon-green/60' 
                      : 'border-cyber-border hover:border-cyber-border-active'
                  }`}
                  style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 90%, 90% 100%, 0% 100%)' }}
                >
                  {/* Subtle active grid accent */}
                  {isActive && (
                    <div className="absolute top-0 right-0 w-2 h-2 bg-neon-green" />
                  )}

                  {/* Service Card Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-2 border border-cyber-border bg-black">
                      {getIcon(service.id)}
                    </div>
                    <span className="font-mono text-[9px] text-cyber-text-muted px-2 py-0.5 border border-cyber-border bg-cyber-gray">
                      {service.technicalLabel}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="font-display font-semibold text-lg text-white mb-3 group-hover:text-neon-green transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="font-sans text-xs text-cyber-text-muted leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>

                  {/* Miniature specs metrics */}
                  <div className="flex items-center space-x-6 border-t border-cyber-border/60 pt-4 font-mono text-[10px] text-cyber-text-muted">
                    <div>
                      LATENCY: <span className="text-neon-cyan">{service.avgLatency}</span>
                    </div>
                    <div>
                      THROUGHPUT: <span className="text-neon-green">{service.concurrencyRate}</span>
                    </div>
                  </div>

                  {/* Corner indicator */}
                  <div className="absolute bottom-3 right-3 text-cyber-text-muted group-hover:text-neon-green transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Specification & Terminal Column (5 cols wide on desktop) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Spec block */}
            <div 
              className="border border-cyber-border bg-cyber-gray p-6 relative overflow-hidden"
              style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 95%, 95% 100%, 0% 100%)' }}
            >
              <div className="font-mono text-[10px] text-neon-green mb-4 tracking-wider">
                &gt; SYSTEM_SPECIFICATION_SHEET
              </div>

              <h3 className="font-display font-semibold text-xl text-white mb-6">
                {activeService.title}
              </h3>

              {/* Specs array */}
              <ul className="space-y-4 mb-6">
                {activeService.detailedSpecs.map((spec, index) => {
                  const parts = spec.split(': ');
                  return (
                    <li key={index} className="flex items-start text-xs font-mono">
                      <span className="text-neon-green mr-2 font-bold">&gt;&gt;</span>
                      <span className="text-cyber-text-muted flex-1 leading-relaxed">
                        {parts[0]}: <span className="text-white font-semibold">{parts[1]}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-cyber-border/80 pt-4 flex justify-between font-mono text-[10px] text-cyber-text-muted">
                <span>COMPILED: SYSTEM_OPTIMAL</span>
                <span>FAILURES: 0.00%</span>
              </div>
            </div>

            {/* Simulated Live Terminal Node Logs */}
            <div className="border border-cyber-border bg-black p-4 h-[200px] flex flex-col justify-between font-mono text-[10px] text-zinc-400 relative overflow-hidden">
              <div className="scanline absolute inset-0 pointer-events-none" />
              
              <div className="space-y-1.5 relative z-10 overflow-y-auto">
                <div className="text-zinc-500 text-[9px] pb-2 border-b border-cyber-border mb-2 flex items-center justify-between">
                  <span>TERMINAL LOG: {activeService.id.toUpperCase()}_THREAD</span>
                  <span className="animate-pulse text-neon-cyan">RECEIVING_STREAM</span>
                </div>

                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={`${activeService.id}-${logTriggerCount}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-1.5"
                  >
                    {activeService.systemLog.map((log, index) => (
                      <div key={index} className="leading-relaxed">
                        <span className="text-neon-cyan">$&gt;</span> {log}
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="font-mono text-[9px] text-zinc-600 flex justify-between pt-2 border-t border-cyber-border">
                <span>BUFFER: ACTIVE</span>
                <span>STREAM: TLS_SECURE_API</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
