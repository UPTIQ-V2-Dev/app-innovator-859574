import type { Feature, Stat, StatsResponse } from '@/types/landing';

export const mockFeatures: Feature[] = [
  {
    id: '1',
    title: 'Lightning Fast',
    description: 'Built with modern React 19 and Vite for optimal performance and developer experience.',
    icon: 'Zap'
  },
  {
    id: '2',
    title: 'Fully Responsive',
    description: 'Beautiful UI that works perfectly on desktop, tablet, and mobile devices.',
    icon: 'Smartphone'
  },
  {
    id: '3',
    title: 'Type Safe',
    description: 'Complete TypeScript integration for better development experience and fewer bugs.',
    icon: 'Shield'
  },
  {
    id: '4',
    title: 'Modern Design',
    description: 'Clean and modern interface built with Tailwind CSS and shadcn/ui components.',
    icon: 'Palette'
  },
  {
    id: '5',
    title: 'Dark Mode',
    description: 'Beautiful light and dark themes that automatically adapt to user preferences.',
    icon: 'Moon'
  },
  {
    id: '6',
    title: 'Secure',
    description: 'Built-in authentication, authorization, and security best practices.',
    icon: 'Lock'
  }
];

export const mockStats: Stat[] = [
  {
    id: '1',
    label: 'Active Users',
    value: '10,000',
    suffix: '+'
  },
  {
    id: '2',
    label: 'Projects Created',
    value: '50,000',
    suffix: '+'
  },
  {
    id: '3',
    label: 'Tasks Completed',
    value: '1M',
    suffix: '+'
  },
  {
    id: '4',
    label: 'Uptime',
    value: '99.9',
    suffix: '%'
  }
];

export const mockStatsResponse: StatsResponse = {
  users: 10247,
  projects: 52341,
  tasks: 1234567,
  uptime: 99.94
};