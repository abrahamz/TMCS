import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import type { Part } from '../types';

export function usePart(uuid: string) {
  return useQuery<Part>({
    queryKey: ['part', uuid],
    queryFn: () => api.getPart(uuid),
    enabled: !!uuid,
  });
}

