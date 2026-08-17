/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Database, Filter, Radio } from 'lucide-react';
import { TECH_ITEMS_DATA } from '../data';
import { TechItem } from '../types';

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const marqueeItemsRow1 = [
    'REACT_19', 'TYPESCRIPT', 'VITE_COMPILER', 'TAILWIND_V4', 'GO_LANG', 'RUST_ENGINE',
    'POSTGRESQL', 'REDIS_DB', 'DOCKER_CONTAINER', 'KUBERNETES', 'GOOGLE_CLOUD', 'AWS_EDGE'
  ];

  const marqueeItemsRow2 = [
    'GRPC_CHANNELS', 'NEST_JS', 'REACT_NATIVE', 'SWIFT_UI', 'KOTLIN_COMPOSE', 'EXPRESS_SERVER',
    'WEBSOCKETS', 'GSAP_MOTION', 'FRAMER_ANIMATE', 'RECHARTS_DATA', 'SECURE_OAUTH', 'TLS_CRYPT'
  ];

  const categories = [
    { id: 'all', name: 'ALL_PROJECT' },
    { id: 'frontend', name: 'ANDROID' },
    { id: 'backend', name: 'IOS' },
    { id: 'mobile', name: 'COMPLEX_WESITE' },
    { id: 'cloud', name: 'CUSTOM_WESITE' }
  ];

  const filteredTechs = activeCategory === 'all'
    ? TECH_ITEMS_DATA
    : TECH_ITEMS_DATA.filter(
      t =>
        t.category === activeCategory ||
        (t.category === 'architecture' && activeCategory === 'backend')
    );

  const getStatusColor = (status: TechItem['status']) => {
    switch (status) {
      case 'OPTIMAL':
        return 'text-neon-green border-neon-green/30 bg-neon-green/5';

      case 'STABLE':
        return 'text-neon-cyan border-neon-cyan/30 bg-neon-cyan/5';

      case 'EXPERIMENTAL':
        return 'text-yellow-400 border-yellow-400/30 bg-yellow-400/5';
    }
  };

  // --------------------------------------------------
  // OPEN TECHNOLOGY IN A NEW TAB
  // --------------------------------------------------
  const openTechnology = (tech: TechItem) => {
    const url = `${window.location.origin}/technology/${tech.id}`;

    window.open(url, '_blank');
  };


  return (
    <section
      id="technology"
      className="relative py-24 bg-black border-t border-cyber-border-active overflow-hidden"
    >

      {/* Background decoration dots */}
      <div className="absolute top-[30%] right-[10%] w-[350px] h-[350px] rounded-full bg-neon-cyan/5 blur-[120px] pointer-events-none" />

      {/* 1. SECTION HEADER */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-16">
        <div className="border-b border-cyber-border pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">

          <div className="space-y-4">
            <div className="font-mono text-xs text-neon-cyan tracking-widest uppercase">
              [AGENCY_CORE_ENGINE_SPEC]
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Technology Stack Marquee & Index
            </h2>
          </div>

          <div className="font-mono text-[11px] text-cyber-text-muted max-w-xs leading-relaxed text-left">
            Our digital products are constructed using elite open-source libraries. Hover below to explore our core compilation nodes.
          </div>

        </div>
      </div> */}

      {/* 2. INFINITE COUNTER-SCROLLING MARQUEE */}
      <div className="relative w-full py-10 bg-cyber-dark/40 border-y border-cyber-border space-y-6 select-none">

        {/* Row 1 */}
        <div className="flex overflow-hidden relative w-full h-14 items-center">

          <div className="flex whitespace-nowrap animate-marquee">

            {marqueeItemsRow1.map((item, idx) => (
              <span
                key={`r1-${idx}`}
                className="font-display font-bold text-3xl sm:text-4xl text-zinc-800 hover:text-neon-green transition-colors mx-8 tracking-widest border border-cyber-border px-6 py-2 bg-black uppercase cursor-none"
              >
                {item}
              </span>
            ))}

            {marqueeItemsRow1.map((item, idx) => (
              <span
                key={`r1-dup-${idx}`}
                className="font-display font-bold text-3xl sm:text-4xl text-zinc-800 hover:text-neon-green transition-colors mx-8 tracking-widest border border-cyber-border px-6 py-2 bg-black uppercase cursor-none"
              >
                {item}
              </span>
            ))}

          </div>
        </div>

        {/* Row 2 */}
        <div className="flex overflow-hidden relative w-full h-14 items-center">

          <div className="flex whitespace-nowrap animate-marquee-reverse">

            {marqueeItemsRow2.map((item, idx) => (
              <span
                key={`r2-${idx}`}
                className="font-display font-bold text-3xl sm:text-4xl text-zinc-800 hover:text-neon-cyan transition-colors mx-8 tracking-widest border border-cyber-border px-6 py-2 bg-black uppercase cursor-none"
              >
                {item}
              </span>
            ))}

            {marqueeItemsRow2.map((item, idx) => (
              <span
                key={`r2-dup-${idx}`}
                className="font-display font-bold text-3xl sm:text-4xl text-zinc-800 hover:text-neon-cyan transition-colors mx-8 tracking-widest border border-cyber-border px-6 py-2 bg-black uppercase cursor-none"
              >
                {item}
              </span>
            ))}

          </div>
        </div>

      </div>

      {/* 3. INTERACTIVE SEARCH / FILTER TERMINAL SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-20" id="work">

        {/* Filters control dock */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-cyber-border bg-cyber-gray p-4 mb-8">

          <div className="flex items-center space-x-2 text-cyber-text-muted font-mono text-xs">
            <Filter className="w-4 h-4 text-neon-green" />
            <span>FILTER_QUERY_SELECTOR:</span>
          </div>

          <div className="flex flex-wrap gap-2">

            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`font-mono text-[10px] px-3.5 py-1.5 transition-all tracking-wider ${activeCategory === cat.id
                  ? 'bg-neon-cyan text-black font-bold'
                  : 'text-cyber-text-muted bg-black border border-cyber-border hover:border-cyber-border-active hover:text-white'
                  }`}
              >
                [{cat.name}]
              </button>
            ))}

          </div>
        </div>

        {/* Filtered Technical Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">

          {filteredTechs.map((tech) => (

            <div
              key={tech.name}

              // --------------------------------------------
              // CLICK TECHNOLOGY -> OPEN NEW TAB
              // --------------------------------------------
              onClick={() => openTechnology(tech)}

              role="button"
              tabIndex={0}

              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  openTechnology(tech);
                }
              }}

              className="border border-cyber-border bg-cyber-dark/80 p-4 text-left relative group hover:border-neon-cyan transition-all duration-300 cursor-pointer"

              style={{
                clipPath:
                  'polygon(0% 0%, 100% 0%, 100% 85%, 85% 100%, 0% 100%)'
              }}
            >

              {/* Category flag icon indicators */}
              <div className="flex justify-between items-start mb-6">

                <span className="font-mono text-[8px] text-cyber-text-muted">
                  {tech.category.toUpperCase()}
                </span>

                <span className="text-[7px] text-zinc-600 font-mono">
                  {tech.version}
                </span>

              </div>

              {/* Tech name */}
              <h4 className="font-display font-semibold text-sm text-white mb-3 group-hover:text-neon-cyan transition-colors">
                {tech.name}
              </h4>

              {/* Integrity status indicator */}
              <div className="flex items-center justify-between border-t border-cyber-border-active pt-3">

                <span className="font-mono text-[7px] text-cyber-text-muted">
                  READY_LEVEL
                </span>

                <span
                  className={`font-mono text-[7px] border px-1.5 py-0.2 uppercase font-semibold ${getStatusColor(
                    tech.status
                  )}`}
                >
                  {tech.status}
                </span>

              </div>

            </div>

          ))}

        </div>

        {/* Dynamic database statistics banner */}
        {/* <div className="mt-8 border border-cyber-border bg-cyber-gray p-4 flex flex-col md:flex-row md:items-center justify-between font-mono text-[10px] text-cyber-text-muted text-left gap-3">

          <div className="flex items-center space-x-2">
            <Database className="w-4 h-4 text-neon-green" />

            <span>
              DB_QUERY:{' '}
              <span className="text-white">
                SELECT * FROM neon_gate_stack_index
              </span>
            </span>
          </div>

          <div className="flex items-center space-x-4">

            <span className="flex items-center gap-1">
              <Radio className="w-3 h-3 text-neon-green animate-pulse" />
              INDEX_PING: 2ms
            </span>

            <span>
              TOTAL_NODES: {TECH_ITEMS_DATA.length}
            </span>

          </div>

        </div> */}

      </div>

    </section>
  );
}