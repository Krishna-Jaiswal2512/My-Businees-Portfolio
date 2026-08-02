/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Monitor, ArrowUpRight, ShieldCheck, Cpu, Smartphone, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import { ProjectItem } from '../types';

export default function SelectedWork() {
  const [activeProject, setActiveProject] = useState<ProjectItem>(PROJECTS_DATA[0]);

  return (
    <section id="work" className="relative py-24 bg-black border-t border-cyber-border-active">
      <div className="absolute bottom-[10%] left-[5%] w-[350px] h-[350px] rounded-full bg-neon-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Labeled Section Header */}
        <div className="border-b border-cyber-border pb-10 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="font-mono text-xs text-neon-cyan tracking-widest uppercase">
              [SYSTEM_INTEGRATION_ARCHIVE]
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Selected Digital Products
            </h2>
          </div>
          <div className="font-mono text-[11px] text-cyber-text-muted max-w-sm leading-relaxed">
            Click on any archive item below to swap the cinematic preview mockups and investigate core compilation metrics.
          </div>
        </div>

        {/* Master Double-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Interactive Project Index (5 cols wide) */}
          <div className="lg:col-span-5 space-y-4">
            {PROJECTS_DATA.map((project) => {
              const isActive = activeProject.id === project.id;
              return (
                <div
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className={`border p-6 bg-cyber-dark/60 text-left transition-all duration-300 relative select-none cursor-none ${
                    isActive 
                      ? 'border-neon-cyan/80 bg-cyber-gray' 
                      : 'border-cyber-border hover:border-cyber-border-active'
                  }`}
                  style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 90%, 90% 100%, 0% 100%)' }}
                >
                  {/* Active Indicator Accent bar */}
                  {isActive && (
                    <div className="absolute top-0 left-0 w-1 h-full bg-neon-cyan animate-pulse" />
                  )}

                  {/* Metadata labels */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[9px] text-cyber-text-muted">
                      CLIENT: {project.client.toUpperCase()}
                    </span>
                    <span className="font-mono text-[9px] text-neon-cyan">
                      [{project.year}]
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-xl text-white group-hover:text-neon-cyan transition-colors mb-2">
                    {project.title}
                  </h3>

                  <p className="font-sans text-xs text-cyber-text-muted leading-relaxed mb-6">
                    {project.subtitle}
                  </p>

                  {/* Tech Stack Mini Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span 
                        key={tech} 
                        className="font-mono text-[9px] border border-cyber-border-active px-2 py-0.5 text-zinc-400 bg-black"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Metrics grid for this card */}
                  <div className="grid grid-cols-3 gap-2 border-t border-cyber-border/60 pt-4 text-left">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-mono text-[8px] text-cyber-text-muted uppercase tracking-tight">
                          {metric.label}
                        </div>
                        <div className="font-display font-bold text-xs text-white">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Corner swap trigger icon */}
                  <div className="absolute bottom-4 right-4 text-cyber-text-muted">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: High-Fidelity Cinematic Mockup Render Frame (7 cols wide) */}
          <div className="lg:col-span-7 h-[500px] flex flex-col">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full flex flex-col justify-between"
              >
                
                {/* 1. Dashboard Mockup Frame */}
                {activeProject.mockupConfig.type === 'dashboard' && (
                  <div className="w-full flex-1 border border-cyber-border bg-cyber-dark/95 flex flex-col overflow-hidden relative shadow-2xl">
                    <div className="scanline absolute inset-0 pointer-events-none" />
                    
                    {/* Mockup Title bar */}
                    <div className="border-b border-cyber-border px-4 py-3 bg-cyber-gray flex items-center justify-between font-mono text-[10px]">
                      <div className="flex items-center space-x-2 text-cyber-text-muted">
                        <Monitor className="w-3.5 h-3.5 text-neon-green" />
                        <span>{activeProject.mockupConfig.titleText}</span>
                      </div>
                      <div className="text-[9px] text-neon-green border border-neon-green/30 px-1.5 py-0.2 bg-neon-green/5">
                        SECURE_THREAD
                      </div>
                    </div>

                    {/* Dashboard Inner Workspace */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-4 text-left select-none overflow-y-auto">
                      
                      {/* Metric widgets inside mockup */}
                      <div className="grid grid-cols-3 gap-3">
                        {activeProject.mockupConfig.metrics?.map((m) => (
                          <div key={m.label} className="border border-cyber-border-active p-2.5 bg-black">
                            <div className="font-mono text-[8px] text-cyber-text-muted uppercase tracking-tight">
                              {m.label}
                            </div>
                            <div className="font-mono text-xs font-bold text-neon-green flex items-center space-x-1 mt-1">
                              <span>{m.value}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Mock Chart Graphic */}
                      <div className="flex-1 border border-cyber-border/40 bg-black/60 p-3 min-h-[120px] flex flex-col justify-between relative">
                        <div className="font-mono text-[8px] text-cyber-text-muted">
                          THROUGHPUT_SPEED_VECTOR (12m delta)
                        </div>
                        {/* Custom SVG line chart inside mockup to look realistic */}
                        <div className="flex-1 flex items-end justify-center w-full px-2 h-20 pt-4">
                          <svg className="w-full h-full text-neon-green/30" viewBox="0 0 400 100" preserveAspectRatio="none">
                            <path
                              d="M 0 80 Q 40 40 80 50 T 160 30 T 240 60 T 320 20 T 400 10 L 400 100 L 0 100 Z"
                              fill="rgba(0, 255, 102, 0.04)"
                            />
                            <path
                              d="M 0 80 Q 40 40 80 50 T 160 30 T 240 60 T 320 20 T 400 10"
                              fill="none"
                              stroke="#00ff66"
                              strokeWidth="1.5"
                            />
                            {/* Accent dots on chart peaks */}
                            <circle cx="80" cy="50" r="2.5" fill="#00ff66" />
                            <circle cx="160" cy="30" r="2.5" fill="#00ff66" />
                            <circle cx="320" cy="20" r="2.5" fill="#00e5ff" />
                          </svg>
                        </div>
                      </div>

                      {/* Code Terminal Output in Dashboard */}
                      <div className="bg-black border border-cyber-border p-3 h-24 overflow-y-auto font-mono text-[9px] text-zinc-500">
                        {activeProject.mockupConfig.terminalLogs?.map((log, i) => (
                          <div key={i} className="leading-tight">
                            <span className="text-neon-cyan">SYS_DEV:</span> {log}
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>
                )}

                {/* 2. Mobile Mockup Frame */}
                {activeProject.mockupConfig.type === 'mobile' && (
                  <div className="w-full flex-1 flex items-center justify-center p-4">
                    <div 
                      className="w-[280px] h-[450px] border-4 border-cyber-border-active bg-black flex flex-col justify-between overflow-hidden relative shadow-2xl"
                      style={{ borderRadius: '24px' }}
                    >
                      <div className="scanline absolute inset-0 pointer-events-none" />
                      
                      {/* Top camera notch */}
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-28 h-4 bg-cyber-border-active rounded-b-xl z-20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-zinc-800" />
                      </div>

                      {/* Status Header */}
                      <div className="pt-5 px-4 pb-2 flex items-center justify-between font-mono text-[8px] text-cyber-text-muted border-b border-cyber-border/40 relative z-10">
                        <span>{activeProject.mockupConfig.mobileLayout?.header}</span>
                        <div className="flex items-center space-x-1 text-neon-cyan">
                          <Smartphone className="w-2.5 h-2.5" />
                          <span>5G_LIVE</span>
                        </div>
                      </div>

                      {/* Mobile App Workspace content */}
                      <div className="flex-1 p-3 space-y-3.5 overflow-y-auto text-left select-none pt-4">
                        <div className="font-mono text-[8px] text-cyber-text-muted flex items-center justify-between">
                          <span>{activeProject.mockupConfig.mobileLayout?.statusLabel}</span>
                          <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-ping" />
                        </div>

                        {/* List items inside simulated mobile screen */}
                        <div className="space-y-2">
                          {activeProject.mockupConfig.mobileLayout?.items.map((item, i) => (
                            <div key={i} className="border border-cyber-border bg-cyber-gray p-2.5 flex items-center justify-between">
                              <div>
                                <div className="font-display font-medium text-[11px] text-white">
                                  {item.title}
                                </div>
                                <div className="font-mono text-[8px] text-cyber-text-muted">
                                  ORDER_INDEX: #00{i + 1}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-mono text-[10px] text-white font-bold">
                                  {item.subtitle}
                                </div>
                                <span className="font-mono text-[8px] text-neon-green">
                                  {item.icon}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Mobile graphic placeholder */}
                        <div className="border border-cyber-border p-2 bg-cyber-dark text-[8px] font-mono text-center text-cyber-text-muted leading-tight">
                          TAP_TRIGGER: [SUBMIT_BUY_ORDER] <br />
                          <span className="text-neon-cyan">LATENCY: 12ms (OPTIMAL)</span>
                        </div>
                      </div>

                      {/* Home bottom bar navigation indicator */}
                      <div className="h-4 pb-1.5 flex items-center justify-center">
                        <div className="w-20 h-1 bg-cyber-border-active rounded-full" />
                      </div>

                    </div>
                  </div>
                )}

                {/* 3. Browser Mockup Frame */}
                {activeProject.mockupConfig.type === 'browser' && (
                  <div className="w-full flex-1 border border-cyber-border bg-cyber-dark/95 flex flex-col overflow-hidden relative shadow-2xl">
                    <div className="scanline absolute inset-0 pointer-events-none" />
                    
                    {/* Browser Address bar */}
                    <div className="border-b border-cyber-border px-4 py-2.5 bg-cyber-gray flex items-center space-x-3 font-mono text-[9px] text-cyber-text-muted">
                      {/* Browser circles */}
                      <div className="flex space-x-1">
                        <span className="w-2 h-2 rounded-full bg-red-500/20" />
                        <span className="w-2 h-2 rounded-full bg-yellow-500/20" />
                        <span className="w-2 h-2 rounded-full bg-green-500/20" />
                      </div>
                      
                      {/* Address url field */}
                      <div className="flex-1 bg-black border border-cyber-border px-3 py-1 text-zinc-400 flex items-center space-x-2">
                        <Compass className="w-2.5 h-2.5 text-neon-green" />
                        <span>{activeProject.mockupConfig.urlPath}</span>
                      </div>
                    </div>

                    {/* Browser webpage preview simulator */}
                    <div className="p-4 flex-1 flex flex-col justify-between text-left space-y-4">
                      
                      <div className="border-b border-cyber-border pb-3">
                        <span className="font-mono text-[8px] text-neon-green tracking-widest">[AXIOM_MODULE_7]</span>
                        <h4 className="font-display font-semibold text-lg text-white mt-1">
                          Autonomous Systems. Pure Speed.
                        </h4>
                      </div>

                      {/* Custom graphics layout simulating developer landing page */}
                      <div className="grid grid-cols-2 gap-3 flex-1 items-stretch">
                        <div className="border border-cyber-border p-3 bg-cyber-gray flex flex-col justify-between">
                          <div className="font-mono text-[8px] text-cyber-text-muted">
                            SYSTEM_GATEWAY
                          </div>
                          <div className="font-mono text-[14px] font-bold text-white tracking-widest">
                            AXM_CONNECT
                          </div>
                          <span className="text-[7px] font-mono text-neon-cyan">API_KEY: VERIFIED_SSL</span>
                        </div>

                        <div className="border border-cyber-border p-3 bg-black/60 flex flex-col justify-between">
                          <div className="font-mono text-[8px] text-cyber-text-muted">
                            EDGE_NODES
                          </div>
                          <div className="font-display font-bold text-xl text-neon-green">
                            100%
                          </div>
                          <span className="text-[7px] font-mono text-cyber-text-muted">SERVED: GLOBAL_EDGE</span>
                        </div>
                      </div>

                      {/* Web browser diagnostic terminal */}
                      <div className="bg-black border border-cyber-border p-3 h-20 overflow-y-auto font-mono text-[9px] text-zinc-600">
                        {activeProject.mockupConfig.terminalLogs?.map((log, i) => (
                          <div key={i}>
                            <span className="text-zinc-500">&gt;&gt;</span> {log}
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>
                )}

                {/* Sub-mockup terminal details info bar */}
                <div className="mt-4 border border-cyber-border bg-cyber-gray p-4 flex flex-col sm:flex-row sm:items-center justify-between font-mono text-[10px] text-cyber-text-muted gap-3 text-left">
                  <div className="space-y-1">
                    {activeProject.terminalDetails.slice(0, 2).map((det, index) => (
                      <div key={index}>
                        <span className="text-neon-cyan">&gt;</span> {det}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center space-x-1.5 text-neon-green bg-neon-green/5 border border-neon-green/30 px-2 py-1 max-w-fit self-start sm:self-center">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>SEC_ENCRYPTED</span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
