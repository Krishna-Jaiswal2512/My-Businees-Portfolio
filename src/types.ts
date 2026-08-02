/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  title: string;
  technicalLabel: string;
  shortDescription: string;
  detailedSpecs: string[];
  systemLog: string[];
  avgLatency: string;
  concurrencyRate: string;
}

export interface MetricItem {
  label: string;
  value: string;
  code: string;
}

export interface ProjectMockupConfig {
  type: 'browser' | 'dashboard' | 'mobile';
  // CSS styling configurations or components to render in the mockup
  titleText: string;
  urlPath?: string;
  metrics?: { label: string; value: string; trend: 'up' | 'stable' }[];
  chartData?: number[];
  terminalLogs?: string[];
  mobileLayout?: {
    header: string;
    items: { title: string; subtitle: string; icon: string }[];
    statusLabel: string;
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  client: string;
  platform: string;
  year: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  mockupConfig: ProjectMockupConfig;
  terminalDetails: string[];
}

export interface ProcessStep {
  step: string;
  label: string;
  systemCommand: string;
  completionRate: string;
  duration: string;
  details: string[];
  status: 'PENDING' | 'INITIALIZING' | 'EXECUTING' | 'COMPILED';
}

export interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'mobile' | 'cloud' | 'architecture';
  status: 'OPTIMAL' | 'STABLE' | 'EXPERIMENTAL';
  version: string;
}

export interface EstimateSelection {
  projectType: 'web-custom' | 'web-app' | 'mobile-app' | 'backend-api' | 'full-stack';
  fidelity: 'minimalist-clean' | 'high-end-cyber' | 'next-gen-cinematic';
  scale: 'startup-mvp' | 'enterprise-grade' | 'custom-hyper';
  features: string[];
  userEmail: string;
  userRequirements: string;
}
