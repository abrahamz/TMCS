import { useState, useEffect } from 'react';

import { Button, Container, Stack, Typography, Grid, Alert } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { ConfigurationTree } from './Tree';
import { Detail } from './Detail';
import type { Configuration } from '../../types';
import { useConfigurations } from '../../hooks/useConfigurations';

export function ConfigurationExplorer() {
    const navigate = useNavigate();
    const [selectedConfig, setSelectedConfig] = useState<Configuration | null>(null);
    const [rootConfig, setRootConfig] = useState<Configuration | null>(null);

    const { uuid } = useParams<{ uuid: string }>();
    const { data: children, isLoading, error } = useConfigurations();

    useEffect(() => {
      if (!isLoading && !error && children) {
        if (children.length > 0) {
          const selectedConfig = children.find((child) => child.uuid === uuid);
          if (selectedConfig) {
            setSelectedConfig(selectedConfig); 
            setRootConfig(children[0]);
          }
        }
      }
    }, [children, isLoading, error]);

    if (!uuid) {
      return (
        <Container maxWidth="lg" sx={{ mt: 4 }}>
          <Alert severity="error">
            Failed to load configuration: No ID provided
          </Alert>
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')} sx={{ mt: 2 }}>
            Back to Dashboard
          </Button>
        </Container>
      );
    }

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
            <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')}>
              Back to Dashboard
            </Button>
            <Typography variant="h4" component="h1">
              Configuration Explorer
            </Typography>
          </Stack>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <ConfigurationTree onSelectConfig={setSelectedConfig} rootConfig={rootConfig} />
            </Grid>
            <Grid item xs={12} md={8}>
              <Detail config={selectedConfig} />
            </Grid>
          </Grid>
        </Container>
    );

}