import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import type { Configuration } from '../types';

export function useConfiguration(uuid: string) {
  return useQuery<Configuration>({
    queryKey: ['configurations', uuid],
    queryFn: () => api.getConfig(uuid),
  });
}

