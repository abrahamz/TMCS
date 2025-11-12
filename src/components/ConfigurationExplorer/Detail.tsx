import { useState, useEffect } from 'react';

import {
  Paper,
  Typography,
  Box,
  Divider,
  Chip,
  CircularProgress,
  Alert,
  Stack,
  Grid,
  Select,
  MenuItem,
  SelectChangeEvent,
} from '@mui/material';
import { useQueryClient } from '@tanstack/react-query';
import { usePart } from '../../hooks/usePart';
import type { Configuration } from '../../types';
import { api } from '../../services/api';
import { usePartStatus } from '@/hooks/usePartStatus';

interface DetailProps {
  config: Configuration | null;
}

export function Detail({ config }: DetailProps) {
  const queryClient = useQueryClient();
  const configPartUuid = config?.partUuid || '';
  const [status, setStatus] = useState<string>('');

  const { data: part, isLoading: partLoading, error: partError } = usePart(configPartUuid);

  const { data: partStatus } = usePartStatus(configPartUuid);

  useEffect(() => {
    setStatus(part?.status || '')
  }, [part]);

  const handleStatusChangeDirect = (event: SelectChangeEvent<string>) => {
    const status = event.target.value;
    console.log(event.target.value)
    api.updatePartStatus(config?.partUuid || '', status).then(() => {
      queryClient.invalidateQueries({
        queryKey: ['partStatus', configPartUuid]
      })

      setStatus(status);
    })
  }
  
  if (!config) {
    return (
      <Paper sx={{ p: 3, height: 'fit-content' }}>
        <Typography variant="h6" gutterBottom>
          Part Details
        </Typography>
        <Alert severity="info">Select a configuration to view details</Alert>
      </Paper>
    );
  }

  if (partLoading) {
    return (
      <Paper sx={{ p: 3, height: 'fit-content' }}>
        <Typography variant="h6" gutterBottom>
          Part Details
        </Typography>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
          <CircularProgress />
        </Box>
      </Paper>
    );
  }

  if (partError) {
    return (
      <Paper sx={{ p: 3, height: 'fit-content' }}>
        <Typography variant="h6" gutterBottom>
          Part Details
        </Typography>
        <Alert severity="error">
          Failed to load part details: {partError instanceof Error ? partError.message : 'Unknown error'}
        </Alert>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3, height: 'fit-content' }}>
      <Typography variant="h6" gutterBottom>
        Part Details
      </Typography>
      <Divider sx={{ mb: 2 }} />

      {part && (
        <Stack spacing={2}>
          <Box>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Name
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 500 }}>
              {part.name}
            </Typography>
          </Box>

          <Divider />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                UUID
              </Typography>
              <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
                {part.uuid}
              </Typography>
            </Grid>

            {part.version && (
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  Version
                </Typography>
                <Chip label={part.version} size="small" variant="outlined" />
              </Grid>
            )}

            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Status
              </Typography>
              {
                partStatus?.allowableStatuses && partStatus.allowableStatuses.length > 1 ? (
                  <Select
                    value={status}
                    label="Age"
                    onChange={handleStatusChangeDirect}
                  >
                    {
                      partStatus?.allowableStatuses.map(allowableStatus => {
                        return <MenuItem key={allowableStatus} value={allowableStatus}>{allowableStatus}</MenuItem>
                      })
                    }
                  </Select>
                ) : (
                  <Chip
                    label={part.status}
                    size="small"
                    color={part.status === 'configuration' ? 'primary' : 'default'}
                  />
                )
              }
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Unit
              </Typography>
              <Typography variant="body2">{part.unit}</Typography>
            </Grid>
          </Grid>

          <Divider />

          <Box>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Configuration Details
            </Typography>
            <Stack spacing={1} sx={{ mt: 1 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Configuration UUID
                </Typography>
                <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
                  {config.uuid}
                </Typography>
              </Box>
              {config.endUnitSerialNo && (
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Serial Number
                  </Typography>
                  <Chip label={config.endUnitSerialNo} size="small" color="secondary" />
                </Box>
              )}
            </Stack>
          </Box>
        </Stack>
      )}

      {!part && (
        <Alert severity="warning">Part information not available</Alert>
      )}
    </Paper>
  );
}

