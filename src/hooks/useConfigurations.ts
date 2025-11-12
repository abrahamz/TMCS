import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import type { Configuration } from '../types';

export function useConfigurations(parentUuid?: string) {
  return useQuery<Configuration[]>({
    queryKey: ['configurations', parentUuid],
    queryFn: () => api.getConfigChildren(parentUuid),
  });
}

