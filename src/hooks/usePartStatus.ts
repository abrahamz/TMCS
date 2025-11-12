import { useMutation, useQuery } from '@tanstack/react-query';
import {
  SelectChangeEvent,
} from '@mui/material';
import { api } from '../services/api';
import type { PartStatus } from '../types';

export function usePartStatus(uuid: string) {
  return useQuery<PartStatus>({
    queryKey: ['partStatus', uuid],
    queryFn: () => api.getPartStatus(uuid),
    enabled: !!uuid,
  });
}

export function useSetPartStatus(uuid: string, status: string) {
  return useMutation({
    mutationKey: ['partStatus', uuid],
    mutationFn: () => api.updatePartStatus(uuid, status)
  })
}

export function useSetPartStatus2(event: SelectChangeEvent, uuid: string) {
  const status = event.target.value;

  return useMutation({
    mutationKey: ['partStatus', uuid],
    mutationFn: () => api.updatePartStatus(uuid, status)
  })
}