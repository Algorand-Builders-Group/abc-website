export type ProjectStatus = 'Idea' | 'Spec' | 'Building' | 'Shipped';
export type ProjectCategory = 'Open Source' | 'Core Protocol' | 'Content' | 'Education' | 'Tooling' | 'Other';

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  status: ProjectStatus;
  category: ProjectCategory;
  needsHelp: boolean;
  links: {
    github?: string;
    docs?: string;
    discussion?: string;
  };
  howToHelp: string[];
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'algorand-dev-toolkit',
    title: 'Algorand Dev Toolkit',
    description: 'A comprehensive CLI tool for Algorand developers to scaffold projects, deploy contracts, and manage local networks.',
    status: 'Building',
    category: 'Tooling',
    needsHelp: true,
    links: {
      github: 'https://github.com/abc/algorand-dev-toolkit',
      docs: 'https://docs.abc.dev/toolkit',
    },
    howToHelp: [
      'Help write documentation',
      'Add new CLI commands',
      'Test on different platforms',
    ],
  },
  {
    id: '2',
    slug: 'algorand-education-hub',
    title: 'Algorand Education Hub',
    description: 'Curated collection of tutorials, guides, and interactive examples for learning Algorand development.',
    status: 'Spec',
    category: 'Education',
    needsHelp: true,
    links: {
      github: 'https://github.com/abc/education-hub',
      discussion: 'https://github.com/abc/education-hub/discussions',
    },
    howToHelp: [
      'Create tutorial content',
      'Review existing materials',
      'Design interactive examples',
    ],
  },
  {
    id: '3',
    slug: 'algorand-state-proofs-guide',
    title: 'State Proofs Implementation Guide',
    description: 'Deep dive documentation and reference implementation for Algorand state proofs.',
    status: 'Building',
    category: 'Core Protocol',
    needsHelp: false,
    links: {
      github: 'https://github.com/abc/state-proofs-guide',
      docs: 'https://docs.abc.dev/state-proofs',
    },
    howToHelp: [
      'Review technical accuracy',
      'Add code examples',
    ],
  },
  {
    id: '4',
    slug: 'algorand-sdk-improvements',
    title: 'Algorand SDK Improvements',
    description: 'Enhancements and bug fixes for the official Algorand SDKs (JS, Python, Go).',
    status: 'Shipped',
    category: 'Open Source',
    needsHelp: false,
    links: {
      github: 'https://github.com/abc/sdk-improvements',
    },
    howToHelp: [],
  },
  {
    id: '5',
    slug: 'algorand-video-series',
    title: 'Algorand Builder Video Series',
    description: 'YouTube series covering Algorand development from basics to advanced topics.',
    status: 'Building',
    category: 'Content',
    needsHelp: true,
    links: {
      docs: 'https://docs.abc.dev/videos',
    },
    howToHelp: [
      'Script writing',
      'Video editing',
      'Topic suggestions',
    ],
  },
  {
    id: '6',
    slug: 'algorand-testing-framework',
    title: 'Algorand Testing Framework',
    description: 'Comprehensive testing utilities and mocks for Algorand smart contracts and dApps.',
    status: 'Idea',
    category: 'Tooling',
    needsHelp: true,
    links: {
      discussion: 'https://github.com/abc/testing-framework/discussions',
    },
    howToHelp: [
      'Define requirements',
      'Design API',
      'Start implementation',
    ],
  },
  {
    id: '7',
    slug: 'algorand-community-wallet',
    title: 'Community Wallet Integration',
    description: 'Open source wallet integration library supporting multiple wallet providers.',
    status: 'Spec',
    category: 'Open Source',
    needsHelp: true,
    links: {
      github: 'https://github.com/abc/community-wallet',
    },
    howToHelp: [
      'Review specification',
      'Implement wallet adapters',
      'Write integration tests',
    ],
  },
  {
    id: '8',
    slug: 'algorand-performance-benchmarks',
    title: 'Algorand Performance Benchmarks',
    description: 'Standardized benchmarking suite for measuring Algorand network and application performance.',
    status: 'Building',
    category: 'Core Protocol',
    needsHelp: false,
    links: {
      github: 'https://github.com/abc/performance-benchmarks',
      docs: 'https://docs.abc.dev/benchmarks',
    },
    howToHelp: [
      'Run benchmarks',
      'Report results',
    ],
  },
];

