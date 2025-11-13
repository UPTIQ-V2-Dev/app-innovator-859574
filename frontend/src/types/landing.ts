export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  id: string;
  label: string;
  value: string;
  suffix?: string;
  prefix?: string;
}

export interface StatsResponse {
  users: number;
  projects: number;
  tasks: number;
  uptime: number;
}