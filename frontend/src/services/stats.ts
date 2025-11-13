import { api } from '@/lib/api';
import type { StatsResponse } from '@/types/landing';
import { mockStatsResponse } from '@/data/landingData';

export const getStats = async (): Promise<StatsResponse> => {
  if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
    return Promise.resolve(mockStatsResponse);
  }
  
  const response = await api.get<StatsResponse>('/api/stats');
  return response.data;
};