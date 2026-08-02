/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, ProjectItem, ProcessStep, TechItem } from './types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'custom-web',
    title: 'Custom Web Development',
    technicalLabel: 'SVC_HTTP_WEB_ENGINE',
    shortDescription: 'Highly optimized, bespoke digital storefronts and marketing terminals engineered for speed, flawless SEO, and maximum conversion rates.',
    detailedSpecs: [
      'Lighthouse Score: 100/100 Core Web Vitals',
      'Asset Delivery: Multi-CDN Edge Caching',
      'Architectures: Static Site Generation (SSG), Incremental Static Regeneration (ISR)',
      'Typography: Tailored display scales with custom responsive layouts'
    ],
    systemLog: [
      '[SYS_INIT] HTTP_WEB_ENGINE mounted successfully.',
      '[OPTIMIZE] Bundling assets with Vite compiler...',
      '[PERF] Total JS payload < 45kb Gzipped.',
      '[DEPLOY] Edge-cached static content mapped globally.'
    ],
    avgLatency: '18ms',
    concurrencyRate: '150k/min'
  },
  {
    id: 'web-apps',
    title: 'Complex Web Applications',
    technicalLabel: 'SVC_REACT_APP_STACK',
    shortDescription: 'Enterprise-grade SaaS products, custom administration dashboards, and rich real-time portals with complex state management and secure access control.',
    detailedSpecs: [
      'State Machine: Client-side synchronized local caches',
      'Real-time: Bidirectional WebSockets and SSE channels',
      'Database: Real-time Firestore or relational Cloud SQL clusters',
      'Fidelity: Interactive charts, responsive workspaces, and nested navigation'
    ],
    systemLog: [
      '[SYS_INIT] REACT_APP_STACK active on 0.0.0.0:3000.',
      '[WS] Secure socket connection established.',
      '[STATE] Local cache synced with remote DB in 8ms.',
      '[MUTATION] Transmitting delta updates successfully.'
    ],
    avgLatency: '42ms',
    concurrencyRate: '1.2M/hr'
  },
  {
    id: 'mobile-apps',
    title: 'Android & iOS Mobile Apps',
    technicalLabel: 'SVC_MOBILE_NATIVE_CORE',
    shortDescription: 'High-performance native and cross-platform mobile experiences that feel fast, run buttery-smooth, and offer exquisite tactile touch interactions.',
    detailedSpecs: [
      'Platform: React Native, Kotlin/Swift custom wrappers',
      'Render Pipeline: 120Hz ProMotion display rendering',
      'Offline Engine: Local SQLite storage with remote delta sync',
      'Integrations: Push payloads, biometric auth, camera, geolocation'
    ],
    systemLog: [
      '[SYS_INIT] MOBILE_NATIVE_CORE initialized on iOS & Android simulators.',
      '[BIO] FaceID/Fingerprint listeners online.',
      '[SYNC] Offline transactions queued: 0.',
      '[PERF] FPS stable at 120fps.'
    ],
    avgLatency: '24ms',
    concurrencyRate: '500k/day'
  },
  {
    id: 'backend-apis',
    title: 'High-Scale Backends & APIs',
    technicalLabel: 'SVC_REST_GRPC_GATEWAY',
    shortDescription: 'Secure, bulletproof REST/GraphQL/gRPC endpoints, microservices architectures, serverless runtimes, and high-performance database design.',
    detailedSpecs: [
      'Languages: Node.js (TypeScript), Go, Rust',
      'Caching Strategy: Multi-tier Redis storage & memory tables',
      'Access Management: JWT OAuth2 + cryptographic session tokens',
      'Ingress: Rate-limiting, DDoS shielding, and automated load balancing'
    ],
    systemLog: [
      '[SYS_INIT] REST_GRPC_GATEWAY running production-cluster.',
      '[DB_POOL] 50 active PostgreSQL database connections.',
      '[CACHE] Redis cache hit rate: 94.2%.',
      '[SEC] Cryptographic signature valid.'
    ],
    avgLatency: '5ms',
    concurrencyRate: '10M/day'
  },
  {
    id: 'ui-ux-design',
    title: 'High-Fidelity UI/UX Design',
    technicalLabel: 'SVC_DESIGN_VECTOR_LAB',
    shortDescription: 'Dark-themed, tactical terminal interfaces, geometric typography systems, and customized visual identities crafted to distinguish premium brands.',
    detailedSpecs: [
      'Design Style: Swiss Grid, Brutalist minimalism, Futuristic HUD',
      'Typography: High-contrast proportional font pairing',
      'Micro-animations: Meaningful gesture triggers and hover replies',
      'Consistency: Enterprise design tokens exported directly to code'
    ],
    systemLog: [
      '[SYS_INIT] DESIGN_VECTOR_LAB visual assets exported.',
      '[GRID] Aligning layout to strict mathematical grid.',
      '[TOKEN] Generating CSS variables from design system...',
      '[RENDER] 100% vector scaling complete without raster loss.'
    ],
    avgLatency: 'N/A',
    concurrencyRate: 'Active'
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'aetheris-erp',
    title: 'Aetheris Cloud ERP',
    subtitle: 'High-performance dashboard control system for automated modern logistics operations.',
    client: 'Aetheris Global Logistics',
    platform: 'Web Application / Enterprise Admin Panel',
    year: '2026',
    metrics: [
      { label: 'Latency', value: '14ms' },
      { label: 'Concurrent Ops', value: '450,000/s' },
      { label: 'Uptime Integrity', value: '99.999%' }
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind v4', 'Framer Motion'],
    mockupConfig: {
      type: 'dashboard',
      titleText: 'Aetheris LOG_CORE Terminal v3.4',
      metrics: [
        { label: 'Ingress Rate', value: '8,412/s', trend: 'up' },
        { label: 'Active nodes', value: '256/256', trend: 'stable' },
        { label: 'Network status', value: 'OPERATIONAL', trend: 'stable' }
      ],
      chartData: [45, 52, 49, 63, 58, 70, 68, 75, 82, 79, 88, 94],
      terminalLogs: [
        '[INFO] Querying LOGISTICS_DB for cargo cluster #7A...',
        '[OK] Found 14,204 active shipments in transit.',
        '[PERF] Route calculation computed in 1.4ms via gRPC.',
        '[SEC] SSL handshake verified with Tokyo Node.'
      ]
    },
    terminalDetails: [
      'LOGICAL_ID: PROJECT_AETHERIS_ERP_SYSTEM',
      'DEPLOYMENT_TARGET: Cloud Run Cluster G-12',
      'INTEGRATION_DEPTH: Enterprise-grade database replication and automated fleet telemetry routing.'
    ]
  },
  {
    id: 'vektor-trading',
    title: 'Vektor High-Freq Client',
    subtitle: 'Tactical mobile currency exchange and high-frequency trading application with ultra-low delay ticker.',
    client: 'Vektor Capital Corp',
    platform: 'Android & iOS Mobile Application',
    year: '2025',
    metrics: [
      { label: 'Ticker Refresh', value: '12ms' },
      { label: 'Frame Rate', value: '120 FPS' },
      { label: 'User Rating', value: '4.95/5.0' }
    ],
    technologies: ['React Native', 'Swift Engine', 'Go Backend', 'WebSockets', 'Tailwind CSS'],
    mockupConfig: {
      type: 'mobile',
      titleText: 'Vektor HFT Core',
      mobileLayout: {
        header: 'VEKTOR.HFT',
        statusLabel: 'FEED: SECURE_LIVE_SSL',
        items: [
          { title: 'BTC/USD', subtitle: '$142,504.22', icon: '+4.8%' },
          { title: 'ETH/USD', subtitle: '$4,112.94', icon: '+3.1%' },
          { title: 'SOL/USD', subtitle: '$285.50', icon: '+12.4%' },
          { title: 'USDT/USD', subtitle: '$1.0001', icon: '0.0%' }
        ]
      }
    },
    terminalDetails: [
      'LOGICAL_ID: PROJECT_VEKTOR_MOBILE_APP',
      'DEPLOYMENT_TARGET: App Store & Google Play',
      'INTEGRATION_DEPTH: Direct WebSockets feeding order book data directly into high-speed local render loop.'
    ]
  },
  {
    id: 'axiom-portal',
    title: 'Axiom Developer Terminal',
    subtitle: 'Visually stunning, high-contrast engineering portal and ecosystem hub for autonomous web builders.',
    client: 'Axiom Autonomous Systems',
    platform: 'Custom Web Terminal & Platform Hub',
    year: '2026',
    metrics: [
      { label: 'First Contentful Paint', value: '0.12s' },
      { label: 'SEO Authority', value: '100%' },
      { label: 'Conversion Lift', value: '+42.8%' }
    ],
    technologies: ['Vite', 'React', 'GSAP ScrollTrigger', 'Tailwind v4', 'Tailwind CSS', 'Motion'],
    mockupConfig: {
      type: 'browser',
      titleText: 'AXIOM_CORE DEPLOYED INSTANCE',
      urlPath: 'https://axiom.io/dev_terminal',
      terminalLogs: [
        'Connecting to axiom.io...',
        'Resolving DNS... Success (3ms)',
        'Downloading content-chunks...',
        'Rendering digital landing engine... DONE in 12ms.'
      ]
    },
    terminalDetails: [
      'LOGICAL_ID: PROJECT_AXIOM_DEVELOPER_PORTAL',
      'DEPLOYMENT_TARGET: Global Edge CDN',
      'INTEGRATION_DEPTH: Custom text layouts, scroll-linked geometric mapping, and lightweight SVG mesh components.'
    ]
  }
];

export const PROCESS_STEPS_DATA: ProcessStep[] = [
  {
    step: '01',
    label: 'PROBE_SYSTEM',
    systemCommand: 'aegis --probe-requirements --deep-analyze',
    completionRate: '100%',
    duration: '48 Hrs',
    details: [
      'Exhaustive analysis of existing system infrastructure and software bottlenecks.',
      'Comprehensive scoping of feature metrics, user-flows, and security objectives.',
      'Definition of strict performance parameters and scale thresholds.'
    ],
    status: 'COMPILED'
  },
  {
    step: '02',
    label: 'VECTOR_MAPPING',
    systemCommand: 'figma --export-design-tokens --swiss-grid',
    completionRate: '100%',
    duration: '72 Hrs',
    details: [
      'Creation of sharp, minimal, user-centered interface layouts focusing on visual clarity.',
      'Definition of exact design tokens (colors, font weights, typographic spacing) mapped directly to code.',
      'Interactive wireframing of responsive structures and complex transition hierarchies.'
    ],
    status: 'COMPILED'
  },
  {
    step: '03',
    label: 'COMPILE_BUILD',
    systemCommand: 'vite build --production --minify-esbuild',
    completionRate: 'Initializing',
    duration: '2-4 Weeks',
    details: [
      'Clean, modular, type-safe software development in React, TypeScript, and Tailwind CSS.',
      'Backend engineering with ultra-fast APIs, Redis cache tables, and PostgreSQL database logic.',
      'Integration of Framer Motion and GSAP for state-of-the-art interactive scrolling animations.'
    ],
    status: 'EXECUTING'
  },
  {
    step: '04',
    label: 'INTEGRITY_AUDIT',
    systemCommand: 'npm run test:security --benchmark --perf',
    completionRate: '0%',
    duration: '96 Hrs',
    details: [
      'Rigorous unit testing, integration tests, and simulated high-concurrency traffic testing.',
      'Full Lighthouse analysis and core web vitals speed verification.',
      'Comprehensive code security auditing to protect sensitive credentials and data pathways.'
    ],
    status: 'INITIALIZING'
  },
  {
    step: '05',
    label: 'SERVICE_INGRESS',
    systemCommand: 'gcloud run deploy --region=us-central1',
    completionRate: '0%',
    duration: '24 Hrs',
    details: [
      'Automated deployment into secure, scale-to-zero container platforms on Cloud Run or AWS.',
      'Global CDN mapping and Edge configuration for sub-100ms globally distributed payload delivery.',
      '24/7 technical monitoring setup with live alerts and automated recovery loops.'
    ],
    status: 'PENDING'
  }
];

export const TECH_ITEMS_DATA: TechItem[] = [
  // Frontend
  { name: 'React 19', category: 'frontend', status: 'OPTIMAL', version: 'v19.0' },
  { name: 'TypeScript', category: 'frontend', status: 'OPTIMAL', version: 'v5.8' },
  { name: 'Vite Compiler', category: 'frontend', status: 'OPTIMAL', version: 'v6.2' },
  { name: 'Tailwind CSS v4', category: 'frontend', status: 'OPTIMAL', version: 'v4.1' },
  { name: 'Framer Motion', category: 'frontend', status: 'OPTIMAL', version: 'v12.2' },
  { name: 'GSAP Animation', category: 'frontend', status: 'OPTIMAL', version: 'v3.12' },
  // Backend
  { name: 'Express / Node.js', category: 'backend', status: 'STABLE', version: 'v22.14' },
  { name: 'Go / gRPC', category: 'backend', status: 'OPTIMAL', version: 'v1.22' },
  { name: 'Rust Engine', category: 'backend', status: 'EXPERIMENTAL', version: 'v1.78' },
  // Mobile
  { name: 'React Native', category: 'mobile', status: 'STABLE', version: 'v0.74' },
  { name: 'Swift UI', category: 'mobile', status: 'OPTIMAL', version: 'v5.0' },
  { name: 'Kotlin Compose', category: 'mobile', status: 'OPTIMAL', version: 'v2.0' },
  // Cloud
  { name: 'Docker Containers', category: 'cloud', status: 'OPTIMAL', version: 'v26.0' },
  { name: 'Kubernetes Orchestration', category: 'cloud', status: 'STABLE', version: 'v1.30' },
  { name: 'Google Cloud Platform', category: 'cloud', status: 'OPTIMAL', version: 'GCP-2026' },
  { name: 'PostgreSQL DB', category: 'architecture', status: 'OPTIMAL', version: 'v16.2' },
  { name: 'Redis Cache', category: 'architecture', status: 'OPTIMAL', version: 'v7.2' }
];

export const WHY_US_REASONS = [
  {
    id: 'performance',
    title: 'Extreme Performance Metrics',
    stat: '100',
    unit: 'Lighthouse',
    description: 'We code with absolute precision. No visual bloat, zero unused dependencies, and highly aggressive caching. Our sites download and interactive instantly.',
    subText: 'AVG_DOM_INTERACTIVE: < 120ms'
  },
  {
    id: 'concurrency',
    title: 'High Concurrency Architectures',
    stat: '10M+',
    unit: 'Req/Day',
    description: 'We build database schemas and microservices capable of digesting millions of continuous operations without memory leaks or server failure.',
    subText: 'CLUSTER_STABILITY: 99.999% uptime'
  },
  {
    id: 'tactical-ux',
    title: 'Tactical Aesthetic Design',
    stat: '0',
    unit: 'Template Usage',
    description: 'Your application is custom-engineered from the ground up. We do not use SaaS templates or basic elements. Every pixel aligns with your product goals.',
    subText: 'GRID_PRECISION: Single-Pixel accuracy'
  }
];
