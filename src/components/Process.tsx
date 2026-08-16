/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Play, Check, ShieldAlert, Cpu, Layers } from 'lucide-react';
import { PROCESS_STEPS_DATA } from '../data';
import { ProcessStep } from '../types';

export default function Process() {
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  // Helper status triggers
  const getStatusLight = (status: ProcessStep['status']) => {
    switch (status) {
      case 'COMPILED':
        return (
          <div className="flex items-center space-x-1.5 font-mono text-[9px] text-neon-green">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
            <span>COMPILED_SUCCESS</span>
          </div>
        );
      case 'EXECUTING':
        return (
          <div className="flex items-center space-x-1.5 font-mono text-[9px] text-neon-cyan animate-flicker">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-ping" />
            <span>EXECUTING_BUILD</span>
          </div>
        );
      case 'INITIALIZING':
        return (
          <div className="flex items-center space-x-1.5 font-mono text-[9px] text-yellow-400">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
            <span>INITIALIZING</span>
          </div>
        );
      case 'PENDING':
        return (
          <div className="flex items-center space-x-1.5 font-mono text-[9px] text-zinc-600">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            <span>QUEUE_WAITING</span>
          </div>
        );
    }
  };

  return (
    <section id="process" className="relative py-24 bg-black border-t border-cyber-border-active">
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-neon-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Labeled Section Header */}
        <div className="border-b border-cyber-border pb-10 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            {/* <div className="font-mono text-xs text-neon-green tracking-widest uppercase">
              [AUTOMATION_BUILD_PIPELINE]
            </div> */}
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Engineering Architecture Process
            </h2>
          </div>
          {/* <div className="font-mono text-[11px] text-cyber-text-muted max-w-xs leading-relaxed">
            Every product moves through our modular deployment pipeline. Hover over any stage to view process deliverables.
          </div> */}
        </div>

        {/* Chronological Process List */}
        <div className="space-y-4">
          {PROCESS_STEPS_DATA.map((step) => {
            const isHovered = hoveredStep === step.step;
            
            return (
              <div
                key={step.step}
                onMouseEnter={() => setHoveredStep(step.step)}
                onMouseLeave={() => setHoveredStep(null)}
                className={`border p-6 bg-cyber-dark/40 transition-all duration-300 text-left relative overflow-hidden select-none ${
                  isHovered 
                    ? 'border-neon-green/60 bg-cyber-gray shadow-[0_0_20px_rgba(0,255,102,0.02)]' 
                    : 'border-cyber-border'
                }`}
                style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 92%, 98% 100%, 0% 100%)' }}
              >
                {/* Visual scanline for hovered items */}
                {isHovered && <div className="scanline absolute inset-0 pointer-events-none" />}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left block: Number and Name */}
                  <div className="lg:col-span-4 flex items-center space-x-6">
                    <span className={`font-display font-bold text-3xl sm:text-4xl tracking-tight transition-colors duration-300 ${
                      isHovered ? 'text-neon-green text-glow-green' : 'text-zinc-700'
                    }`}>
                      {step.step}
                    </span>
                    <div>
                      {/* <div className="font-mono text-[9px] text-cyber-text-muted tracking-widest uppercase">
                        PIPELINE_MODULE
                      </div> */}
                      <h3 className="font-display font-semibold text-lg text-white">
                        {step.label}
                      </h3>
                    </div>
                  </div>

                  {/* Middle block: Simulated Command Prompt */}
                  <div className="lg:col-span-5 border border-cyber-border/80 bg-black px-4 py-2.5 flex items-center justify-between font-mono text-[10px]">
                    <div className="flex items-center space-x-2 text-zinc-400">
                      <span className="text-neon-cyan">$</span>
                      <span className="truncate max-w-[280px] sm:max-w-md">{step.systemCommand}</span>
                    </div>
                    {isHovered ? (
                      <span className="text-neon-green animate-pulse flex items-center space-x-1 font-bold">
                        <span>LIVE</span>
                        <Play className="w-2.5 h-2.5 fill-neon-green text-neon-green" />
                      </span>
                    ) : (
                      <span className="text-zinc-600">IDLE</span>
                    )}
                  </div>

                  {/* Right block: Duration and Execution Rate */}
                  <div className="lg:col-span-3 flex items-center justify-between lg:justify-end lg:space-x-8">
                    <div className="text-left lg:text-right">
                      <div className="font-mono text-[8px] text-cyber-text-muted">DURATION_EST</div>
                      <div className="font-mono text-xs font-semibold text-white">{step.duration}</div>
                    </div>
                    <div>
                      <div className="font-mono text-[8px] text-cyber-text-muted text-right">COMPLETION</div>
                      <div className="text-right">{getStatusLight(step.status)}</div>
                    </div>
                  </div>

                </div>

                {/* Stretched Sub-Details Reveal Area */}
                <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  isHovered ? 'max-h-60 mt-6 pt-6 border-t border-cyber-border' : 'max-h-0'
                }`}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="font-mono text-[9px] text-neon-green flex items-center space-x-1.5">
                          {idx === 0 && <Cpu className="w-3.5 h-3.5" />}
                          {idx === 1 && <Layers className="w-3.5 h-3.5" />}
                          {idx === 2 && <Check className="w-3.5 h-3.5" />}
                          <span>TASK_0{idx + 1}</span>
                        </div>
                        <p className="font-sans text-[11px] text-cyber-text-muted leading-relaxed">
                          {detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
