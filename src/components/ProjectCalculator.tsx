/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Calculator, Terminal, CheckCircle2, DollarSign, Hourglass, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

interface FeatureOption {
  id: string;
  name: string;
  cost: number;
  technicalLabel: string;
}

export default function ProjectCalculator({ onConfigLock }: { onConfigLock?: (summary: string) => void }) {
  const [projectType, setProjectType] = useState<'custom-web' | 'web-app' | 'mobile-app' | 'backend-api' | 'full-stack'>('web-app');
  const [fidelity, setFidelity] = useState<'minimalist' | 'cyber-hud' | 'cinematic'>('cyber-hud');
  const [scale, setScale] = useState<'mvp' | 'enterprise' | 'hyper'>('mvp');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['auth', 'charts']);
  const [isCompiling, setIsCompiling] = useState(false);
  const [compilationProgress, setCompilationProgress] = useState(0);
  const [hasCompiled, setHasCompiled] = useState(false);

  // Math Baselines
  const basePrices = {
    'custom-web': 12000,
    'web-app': 28000,
    'mobile-app': 35000,
    'backend-api': 18000,
    'full-stack': 45000
  };

  const baseHours = {
    'custom-web': 120,
    'web-app': 240,
    'mobile-app': 300,
    'backend-api': 180,
    'full-stack': 420
  };

  const fidelityModifiers = {
    'minimalist': 1.0,
    'cyber-hud': 1.15,
    'cinematic': 1.35
  };

  const scaleModifiers = {
    'mvp': 1.0,
    'enterprise': 1.25,
    'hyper': 1.5
  };

  const featureOptions: FeatureOption[] = [
    { id: 'auth', name: 'Advanced User Auth & Biometrics', cost: 3500, technicalLabel: 'INTEG_AUTH_CRYPT' },
    { id: 'charts', name: 'Dynamic Analytics & Charts', cost: 4500, technicalLabel: 'INTEG_RECHARTS_D3' },
    { id: 'stripe', name: 'Secure Stripe Payments Suite', cost: 3000, technicalLabel: 'INTEG_STRIPE_PAY' },
    { id: 'gemini', name: 'Gemini AI Proxy Integration', cost: 6500, technicalLabel: 'INTEG_GEMINI_AI_AGENT' },
    { id: 'websockets', name: 'Real-time WebSockets / Sync', cost: 5000, technicalLabel: 'INTEG_WS_SOCKET_SERVER' },
    { id: 'cms', name: 'Bespoke Markdown / Content CMS', cost: 2500, technicalLabel: 'INTEG_CONTENT_CMS' }
  ];

  // Recalculations
  const getTotals = () => {
    const basePrice = basePrices[projectType];
    const baseHour = baseHours[projectType];
    
    const modifier = fidelityModifiers[fidelity] * scaleModifiers[scale];
    
    let featuresCost = 0;
    featureOptions.forEach(f => {
      if (selectedFeatures.includes(f.id)) {
        featuresCost += f.cost;
      }
    });

    const totalBudget = Math.round(basePrice * modifier + featuresCost);
    const totalHours = Math.round(baseHour * modifier + (selectedFeatures.length * 15));

    return { totalBudget, totalHours };
  };

  const { totalBudget, totalHours } = getTotals();

  const handleFeatureToggle = (id: string) => {
    setSelectedFeatures(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
    setHasCompiled(false);
  };

  useEffect(() => {
    setHasCompiled(false);
  }, [projectType, fidelity, scale]);

  const handleCompileConfig = () => {
    setIsCompiling(true);
    setCompilationProgress(0);
    setHasCompiled(false);

    const interval = setInterval(() => {
      setCompilationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsCompiling(false);
          setHasCompiled(true);
          
          // Fire callback to lock form details if needed
          if (onConfigLock) {
            const sumText = `CONFIG_SUMMARY:\n- ARCHITECTURE: ${projectType.toUpperCase()}\n- FIDELITY: ${fidelity.toUpperCase()}\n- SCALE: ${scale.toUpperCase()}\n- PLUGINS: [${selectedFeatures.join(', ')}]\n- HOURLY_BUDGET: ${totalHours} Hours\n- EST_BUDGET: $${totalBudget.toLocaleString()}`;
            onConfigLock(sumText);
          }
          return 100;
        }
        return prev + 10;
      });
    }, 80);
  };

  return (
    <section id="calculator" className="relative py-24 bg-black border-t border-cyber-border-active">
      <div className="absolute top-[30%] left-[5%] w-[350px] h-[350px] rounded-full bg-neon-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Labeled Section Header */}
        <div className="border-b border-cyber-border pb-10 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="font-mono text-xs text-neon-green tracking-widest uppercase">
              [INTERACTIVE_ARCHITECT_CALCULATOR]
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Project Budget & Scope Compiler
            </h2>
          </div>
          <div className="font-mono text-[11px] text-cyber-text-muted max-w-xs leading-relaxed text-left">
            Select your architecture parameters below. Our mathematical compiler calculates baseline engineering scopes in real time.
          </div>
        </div>

        {/* Master dual panel setup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left panel: Config controls (7 cols wide) */}
          <div className="lg:col-span-7 space-y-8 border border-cyber-border bg-cyber-dark/40 p-6 sm:p-8 text-left" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 97%, 97% 100%, 0% 100%)' }}>
            
            {/* 1. Project Type Selector */}
            <div className="space-y-3">
              <label className="font-mono text-xs text-neon-green tracking-widest uppercase block">
                [01] SELECT_CORE_ARCHITECTURE
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { id: 'custom-web', name: 'Custom Storefront', code: 'WEB_STATIC' },
                  { id: 'web-app', name: 'Complex Web SaaS', code: 'WEB_APP_SPA' },
                  { id: 'mobile-app', name: 'iOS/Android Native', code: 'MOBILE_NATIVE' },
                  { id: 'backend-api', name: 'High-Scale Backend', code: 'API_MICRO' },
                  { id: 'full-stack', name: 'Full Ecosystem', code: 'SYS_FULL_STACK' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setProjectType(t.id as any)}
                    className={`p-3 text-left border relative transition-all ${
                      projectType === t.id
                        ? 'border-neon-green text-white bg-cyber-gray'
                        : 'border-cyber-border hover:border-cyber-border-active text-cyber-text-muted'
                    }`}
                  >
                    <div className="font-mono text-[8px] text-cyber-text-muted">{t.code}</div>
                    <div className="font-display font-semibold text-xs mt-1.5">{t.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Visual Fidelity */}
            <div className="space-y-3">
              <label className="font-mono text-xs text-neon-cyan tracking-widest uppercase block">
                [02] AESTHETIC_FIDELITY_TUNER
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'minimalist', name: 'Minimalist Clean', desc: 'Sober Swiss grids' },
                  { id: 'cyber-hud', name: 'High-End Cyber', desc: 'HUD terminals' },
                  { id: 'cinematic', name: 'Cinematic GSAP', desc: 'Heavy visual motion' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFidelity(f.id as any)}
                    className={`p-3 text-left border transition-all ${
                      fidelity === f.id
                        ? 'border-neon-cyan text-white bg-cyber-gray'
                        : 'border-cyber-border hover:border-cyber-border-active text-cyber-text-muted'
                    }`}
                  >
                    <div className="font-display font-semibold text-xs">{f.name}</div>
                    <div className="font-mono text-[8px] text-cyber-text-muted mt-1">{f.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Scalability requirements */}
            <div className="space-y-3">
              <label className="font-mono text-xs text-white tracking-widest uppercase block">
                [03] SCALABILITY_&_REDUNDANCY
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'mvp', name: 'Startup MVP', desc: 'Standard instances' },
                  { id: 'enterprise', name: 'Enterprise Cluster', desc: 'Multi-zone clusters' },
                  { id: 'hyper', name: 'Global Hyper-Scale', desc: 'Edge CDN replication' }
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setScale(s.id as any)}
                    className={`p-3 text-left border transition-all ${
                      scale === s.id
                        ? 'border-white text-white bg-cyber-gray'
                        : 'border-cyber-border hover:border-cyber-border-active text-cyber-text-muted'
                    }`}
                  >
                    <div className="font-display font-semibold text-xs">{s.name}</div>
                    <div className="font-mono text-[8px] text-cyber-text-muted mt-1">{s.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Feature modules */}
            <div className="space-y-3">
              <label className="font-mono text-xs text-neon-green tracking-widest uppercase block">
                [04] REQUIRED_INTEGRATION_MODULES
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {featureOptions.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <div
                      key={feat.id}
                      onClick={() => handleFeatureToggle(feat.id)}
                      className={`p-3 border flex items-center justify-between select-none cursor-none ${
                        isChecked
                          ? 'border-neon-green bg-neon-green/5'
                          : 'border-cyber-border hover:border-cyber-border-active'
                      }`}
                    >
                      <div>
                        <span className="font-mono text-[8px] text-cyber-text-muted block uppercase">
                          {feat.technicalLabel}
                        </span>
                        <span className={`font-sans text-xs font-semibold ${isChecked ? 'text-white' : 'text-cyber-text-muted'}`}>
                          {feat.name}
                        </span>
                      </div>
                      <div className={`w-3.5 h-3.5 border flex items-center justify-center transition-all ${
                        isChecked ? 'bg-neon-green border-neon-green' : 'border-cyber-border'
                      }`}>
                        {isChecked && <div className="w-1.5 h-1.5 bg-black" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right panel: Live pricing output terminal (5 cols wide) */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-cyber-border bg-black p-6 relative overflow-hidden" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 95%, 95% 100%, 0% 100%)' }}>
            <div className="scanline absolute inset-0 pointer-events-none" />
            
            <div className="space-y-6">
              
              {/* Compiler Header */}
              <div className="flex items-center justify-between border-b border-cyber-border pb-4 font-mono text-[10px] text-cyber-text-muted">
                <span className="flex items-center gap-1">
                  <Calculator className="w-4 h-4 text-neon-green" /> COMPILATION_ENGINE
                </span>
                <span className="animate-pulse text-neon-cyan">SYS_CALCULATOR</span>
              </div>

              {/* Major statistics display */}
              <div className="space-y-4 text-left">
                
                {/* Budget */}
                <div className="border border-cyber-border p-4 bg-cyber-gray">
                  <span className="font-mono text-[9px] text-cyber-text-muted uppercase block">
                    TOTAL_ESTIMATED_BUDGET
                  </span>
                  <div className="flex items-center space-x-2 mt-1.5">
                    <DollarSign className="w-6 h-6 text-neon-green" />
                    <span className="font-display font-bold text-4xl text-white text-glow-green">
                      {totalBudget.toLocaleString()}
                    </span>
                    <span className="font-mono text-[9px] text-cyber-text-muted uppercase self-end mb-1">
                      (USD Baseline)
                    </span>
                  </div>
                </div>

                {/* Hours */}
                <div className="border border-cyber-border p-4 bg-cyber-gray">
                  <span className="font-mono text-[9px] text-cyber-text-muted uppercase block">
                    ESTIMATED_ENGINEERING_HOURS
                  </span>
                  <div className="flex items-center space-x-2 mt-1.5">
                    <Hourglass className="w-5 h-5 text-neon-cyan" />
                    <span className="font-display font-bold text-3xl text-white text-glow-cyan">
                      {totalHours}
                    </span>
                    <span className="font-mono text-[9px] text-cyber-text-muted uppercase self-end mb-1">
                      Hours of construction
                    </span>
                  </div>
                </div>

              </div>

              {/* Dynamic live compilation progress */}
              {isCompiling && (
                <div className="space-y-2 text-left">
                  <div className="flex justify-between font-mono text-[9px] text-neon-cyan">
                    <span>BUILD_COMPILATION_IN_PROGRESS...</span>
                    <span>{compilationProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-cyber-gray border border-cyber-border">
                    <div 
                      className="h-full bg-neon-cyan transition-all duration-100"
                      style={{ width: `${compilationProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Compiled Receipt feedback */}
              {hasCompiled && (
                <div className="border border-neon-green/30 bg-neon-green/5 p-4 text-left font-mono text-[10px] text-zinc-400 space-y-2 relative">
                  <div className="absolute top-2 right-2 flex items-center space-x-1.5 text-neon-green">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span className="text-[9px] font-bold">LOCKED</span>
                  </div>
                  <div className="text-white border-b border-cyber-border pb-2 mb-2 font-bold uppercase tracking-wider">
                    COMPILER_LOCKOUT_COMPLETED
                  </div>
                  <div>&gt; ARCH: {projectType.toUpperCase()}</div>
                  <div>&gt; FIDELITY: {fidelity.toUpperCase()}</div>
                  <div>&gt; SCALE: {scale.toUpperCase()}</div>
                  <div>&gt; INTEGRATIONS: [{selectedFeatures.join(', ')}]</div>
                  <div className="text-neon-green font-semibold pt-1">
                    &gt; BUDGET CONFIRMED. READY FOR TRANSMISSION below.
                  </div>
                </div>
              )}

            </div>

            {/* Button compiler */}
            <div className="pt-6 border-t border-cyber-border mt-6">
              <button
                onClick={handleCompileConfig}
                disabled={isCompiling}
                className="w-full font-mono text-xs text-black bg-neon-green hover:bg-neon-cyan disabled:bg-zinc-800 disabled:text-zinc-600 disabled:border-zinc-800 px-6 py-4 tracking-widest font-bold transition-all relative flex items-center justify-center space-x-2"
                style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 80%, 94% 100%, 0% 100%)' }}
              >
                <Terminal className="w-4 h-4" />
                <span>{isCompiling ? 'COMPILING_METRICS...' : 'COMPILE_AND_LOCK_ESTIMATE'}</span>
              </button>
              
              <div className="flex items-center space-x-2 justify-center font-mono text-[8px] text-cyber-text-muted mt-3">
                <ShieldAlert className="w-3.5 h-3.5 text-zinc-600" />
                <span>EST_DISCLAIMER: Exact pricing negotiated at contract execution.</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
