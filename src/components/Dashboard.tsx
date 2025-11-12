import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Alert,
} from '@mui/material';
import { useConfigurations } from '../hooks/useConfigurations';
import { useNavigate } from 'react-router-dom';
import type { Configuration } from '../types';

export function Dashboard() {
  const { data: configurations, isLoading, error } = useConfigurations();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error">
          Failed to load configurations: {error instanceof Error ? error.message : 'Unknown error'}
        </Alert>
      </Container>
    );
  }

  const handleConfigClick = (config: Configuration) => {
    navigate(`/config/${config.uuid}`);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Time Machine Configurations
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Select a configuration to explore its structure
      </Typography>

      <Grid container spacing={3}>
        {configurations?.map((config) => (
          <Grid item xs={12} sm={6} md={4} key={config.uuid}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
              onClick={() => handleConfigClick(config)}
            >
              <CardContent>
                <Typography variant="h6" component="h2" gutterBottom>
                  Configuration
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  UUID: {config.uuid.substring(0, 8)}...
                </Typography>
                {config.endUnitSerialNo && (
                  <Typography variant="body2" color="primary" sx={{ mt: 1 }}>
                    Serial: {config.endUnitSerialNo}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {configurations?.length === 0 && (
        <Alert severity="info" sx={{ mt: 4 }}>
          No configurations found
        </Alert>
      )}
    </Container>
  );
}

