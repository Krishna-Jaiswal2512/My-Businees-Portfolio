/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, ProjectItem, ProcessStep, TechItem } from './types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'mobile-apps',
    title: 'Android & iOS Mobile Apps',
    technicalLabel: 'CUSTOM MOBILE APP DEVELOPMENT',
    shortDescription:
      'Custom mobile applications designed to give your customers a fast, smooth and reliable experience on Android and iOS.',

    detailedSpecs: [
      'What You Get: Custom Android & iOS mobile application',
      'User Experience: Modern, responsive and easy-to-use interface',
      'Features: Login, notifications, payments',
      'Integration: APIs, third-party services and business systems'
    ],

    systemLog: [
      '[START] Understanding your mobile app requirements...',
      '[DESIGN] Creating a smooth and user-friendly experience...',
      '[BUILD] Developing core features and functionality...',
      '[READY] Application prepared for testing and deployment.'
    ],

    avgLatency: 'ANDROID + IOS',
    concurrencyRate: 'CUSTOM BUILD'
  },

  {
    id: 'custom-web',
    title: 'Custom Web Development',
    technicalLabel: 'CUSTOM WEBSITE DEVELOPMENT',
    shortDescription:
      'Modern, responsive websites built around your brand, business goals and customer needs.',

    detailedSpecs: [
      'What You Get: Custom-designed business website',
      'Experience: Responsive design for mobile, tablet and desktop',
      'Features: Contact forms, animations, integrations and custom sections',
      'Delivery: Fast, polished and production-ready website'
    ],

    systemLog: [
      '[START] Understanding your business and website requirements...',
      '[DESIGN] Building a modern visual experience...',
      '[BUILD] Developing responsive website sections...',
      '[READY] Website prepared for launch.'
    ],

    avgLatency: 'WEB + MOBILE',
    concurrencyRate: 'CUSTOM BUILD'
  },

  {
    id: 'web-apps',
    title: 'Complex Web Applications',
    technicalLabel: 'CUSTOM WEB APPLICATIONS',
    shortDescription:
      'Powerful web applications built for businesses that need more than a traditional website.',

    detailedSpecs: [
      'What You Get: Custom web application built around your workflow',
      'Features: User accounts, dashboards, forms and business functionality',
      'Integration: APIs, databases, payment systems and third-party services',
      'Experience: Secure, responsive and easy-to-use application'
    ],

    systemLog: [
      '[START] Understanding application requirements and workflow...',
      '[ARCHITECTURE] Planning features and user experience...',
      '[BUILD] Developing application functionality...',
      '[READY] Application prepared for testing and deployment.'
    ],

    avgLatency: 'WEB APP',
    concurrencyRate: 'CUSTOM BUILD'
  },

  {
    id: 'backend-apis',
    title: 'Redesign & Improve Your Existing Web Application',
    technicalLabel: 'APPLICATION REDESIGN',
    shortDescription:
      'Give your existing application a modern look, better user experience and a more professional appearance without rebuilding everything from scratch.',

    detailedSpecs: [
      'What You Get: Modern redesign of your existing application',
      'User Experience: Better navigation, layouts and overall usability',
      'Improvements: Responsive design, visual updates and performance improvements',
      'Preservation: Keep your existing features and business functionality'
    ],

    systemLog: [
      '[START] Reviewing your existing application...',
      '[AUDIT] Identifying UI and user experience improvements...',
      '[REDESIGN] Modernizing layouts and visual elements...',
      '[READY] Improved application prepared for release.'
    ],

    avgLatency: 'EXISTING APP',
    concurrencyRate: 'REDESIGN + IMPROVE'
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
    label: 'UNDERSTAND_REQUIREMENTS',
    systemCommand: 'client --analyze-requirements --define-scope',
    completionRate: '100%',
    duration: '1-2 Days',
    details: [
      'Understand the client’s business, goals, target audience, and project expectations.',
      'Gather all required pages, features, functionality, content, and technical requirements.',
      'Finalize the project scope, timeline, deliverables, and development requirements.'
    ],
    status: 'COMPILED'
  },
  {
    step: '02',
    label: 'DESIGN_APPROVAL',
    systemCommand: 'figma --create-design --client-review',
    completionRate: '100%',
    duration: '2-4 Days',
    details: [
      'Create the initial UI/UX design based on the approved project requirements.',
      'Share the design with the client for review, feedback, and visual adjustments.',
      'Implement feedback and finalize the design after receiving client approval.'
    ],
    status: 'COMPILED'
  },
  {
    step: '03',
    label: 'FIRST_RELEASE',
    systemCommand: 'build --develop-approved-design --first-release',
    completionRate: 'Initializing',
    duration: '1-3 Weeks',
    details: [
      'Develop the approved design with all agreed features and required functionality.',
      'Perform responsive testing and verify the website across different devices and browsers.',
      'Deliver the first working version to the client for review and feedback.'
    ],
    status: 'EXECUTING'
  },
  {
    step: '04',
    label: 'REQUIRED_CHANGES',
    systemCommand: 'revision --apply-feedback --optimize-build',
    completionRate: '0%',
    duration: '1-3 Days',
    details: [
      'Collect and review the client’s feedback and requested changes from the first release.',
      'Implement the required revisions, corrections, content updates, and improvements.',
      'Review the updated version with the client and confirm that all requested changes are completed.'
    ],
    status: 'INITIALIZING'
  },
  {
    step: '05',
    label: 'FINAL_DELIVERY',
    systemCommand: 'deploy --production --final-delivery',
    completionRate: '0%',
    duration: '1-2 Days',
    details: [
      'Perform final testing, quality checks, responsiveness checks, and performance verification.',
      'Deploy the completed project to the client’s production hosting or preferred platform.',
      'Deliver the final website along with required access, files, credentials, and project handover.'
    ],
    status: 'PENDING'
  }
];

export const TECH_ITEMS_DATA: TechItem[] = [
  // Frontend
  {
    id: 'react-19',
    name: 'React 19',
    category: 'frontend',
    status: 'OPTIMAL',
    version: 'v19.0'
  },

  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    status: 'OPTIMAL',
    version: 'v5.8'
  },

  {
    id: 'vite-compiler',
    name: 'Vite Compiler',
    category: 'frontend',
    status: 'OPTIMAL',
    version: 'v6.2'
  },

  {
    id: 'tailwind-css',
    name: 'Tailwind CSS v4',
    category: 'frontend',
    status: 'OPTIMAL',
    version: 'v4.1'
  },

  {
    id: 'framer-motion',
    name: 'Framer Motion',
    category: 'frontend',
    status: 'OPTIMAL',
    version: 'v12.2'
  },

  {
    id: 'gsap-animation',
    name: 'GSAP Animation',
    category: 'frontend',
    status: 'OPTIMAL',
    version: 'v3.12'
  },

  // Backend
  {
    id: 'express-nodejs',
    name: 'Express / Node.js',
    category: 'backend',
    status: 'STABLE',
    version: 'v22.14'
  },

  {
    id: 'go-grpc',
    name: 'Go / gRPC',
    category: 'backend',
    status: 'OPTIMAL',
    version: 'v1.22'
  },

  {
    id: 'rust-engine',
    name: 'Rust Engine',
    category: 'backend',
    status: 'EXPERIMENTAL',
    version: 'v1.78'
  },

  // Mobile
  {
    id: 'react-native',
    name: 'React Native',
    category: 'mobile',
    status: 'STABLE',
    version: 'v0.74'
  },

  {
    id: 'swift-ui',
    name: 'Swift UI',
    category: 'mobile',
    status: 'OPTIMAL',
    version: 'v5.0'
  },

  {
    id: 'kotlin-compose',
    name: 'Kotlin Compose',
    category: 'mobile',
    status: 'OPTIMAL',
    version: 'v2.0'
  },

  // Cloud
  {
    id: 'docker-containers',
    name: 'Docker Containers',
    category: 'cloud',
    status: 'OPTIMAL',
    version: 'v26.0'
  },

  {
    id: 'kubernetes',
    name: 'Kubernetes Orchestration',
    category: 'cloud',
    status: 'STABLE',
    version: 'v1.30'
  },

  {
    id: 'google-cloud',
    name: 'Google Cloud Platform',
    category: 'cloud',
    status: 'OPTIMAL',
    version: 'GCP-2026'
  },

  {
    id: 'postgresql',
    name: 'PostgreSQL DB',
    category: 'architecture',
    status: 'OPTIMAL',
    version: 'v16.2'
  },

  {
    id: 'redis-cache',
    name: 'Redis Cache',
    category: 'architecture',
    status: 'OPTIMAL',
    version: 'v7.2'
  }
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
