import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  CircularProgress,
  Alert,
  Button,
  Stack,
  List,
  ListItem,
  ListItemButton,
  Collapse,
  Divider,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  ChevronRight as ChevronRightIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import { useConfigurations } from '../../hooks/useConfigurations';
import { usePart } from '../../hooks/usePart';
import { useNavigate } from 'react-router-dom';
import type { Configuration } from '../../types';

interface ConfigTreeNodeProps {
  config: Configuration;
  level?: number;
  onSelect?: (config: Configuration) => void;
  selectedConfig?: Configuration | null;
}

function ConfigTreeNode({ config, level = 0, onSelect, selectedConfig }: ConfigTreeNodeProps) {
  const [expanded, setExpanded] = useState(level === 0);
  const { data: part, isLoading: partLoading } = usePart(config.partUuid);
  const { data: children, isLoading: childrenLoading } = useConfigurations(config.uuid);

  const hasChildren = children && children.length > 0;
  const isSelected = selectedConfig?.uuid === config.uuid;

  const handleToggle = () => {
    hasChildren && setExpanded(!expanded);
  };

  const handleClick = () => {
    onSelect?.(config);
  };

  return (
    <>
      <ListItem
        disablePadding
        sx={{
          pl: level * 2,
          ml: (level - 1) * 2,
          borderLeft: level > 0 ? '1px solid' : 'none',
          borderColor: 'divider',
        }}
      >
        <ListItemButton 
          sx={{ 
            py: 1.5,
            backgroundColor: isSelected ? 'action.selected' : 'transparent',
            '&:hover': {
              backgroundColor: isSelected ? 'action.selected' : 'action.hover',
            },
          }}
          onClick={handleClick}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%' }}>
            {hasChildren ? (
              expanded ? (
                <ExpandMoreIcon 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggle();
                  }}
                  fontSize="small" 
                  sx={{ cursor: 'pointer' }}
                />
              ) : (
                <ChevronRightIcon 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggle();
                  }}
                  fontSize="small" 
                  sx={{ cursor: 'pointer' }}
                />
              )
            ) : (
              <Box sx={{ width: 24 }} />
            )}
            {partLoading ? (
              <CircularProgress size={16} />
            ) : (
              <>
                <Typography variant="body1" component="span" sx={{ flexGrow: 1 }}>
                  {part?.name || 'Unknown Part'}
                </Typography>
              </>
            )}
          </Box>
        </ListItemButton>
      </ListItem>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        {childrenLoading ? (
          <Box sx={{ pl: (level + 1) * 2 + 4, py: 2 }}>
            <CircularProgress size={16} />
          </Box>
        ) : (
          <List component="div" disablePadding key={config.uuid}>
            {children && children.length > 0 ? (
              children.map((child, index) => (
                <React.Fragment key={child.uuid}>
                  <ConfigTreeNode 
                    config={child} 
                    level={level + 1} 
                    onSelect={onSelect}
                    selectedConfig={selectedConfig}
                  />
                  {index < children.length - 1 && <Divider sx={{ ml: (level + 1) * 2 + 4 }} />}
                </React.Fragment>
              ))
            ) : (
              <Box sx={{ pl: (level + 1) * 2 + 4, py: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  No children
                </Typography>
              </Box>
            )}
          </List>
        )}
      </Collapse>
    </>
  );
}

interface ConfigurationTreeProps {
  onSelectConfig?: (config: Configuration) => void;
  selectedConfig?: Configuration | null;
  rootConfig?: Configuration | null;
}

export function ConfigurationTree({ onSelectConfig, selectedConfig, rootConfig }: ConfigurationTreeProps) {
  const navigate = useNavigate();
  const { data: children, isLoading, error } = useConfigurations(rootConfig?.uuid || '');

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
          Failed to load configuration: {error instanceof Error ? error.message : 'Unknown error'}
        </Alert>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Back to Dashboard
        </Button>
      </Container>
    );
  }

  if (!children || children.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')}>
            Back to Dashboard
          </Button>
          <Typography variant="h4" component="h1">
            Configuration Explorer
          </Typography>
        </Stack>
        <Alert severity="info">No child configurations found</Alert>
      </Container>
    );
  }

  return (
    <Paper sx={{ p: 2 }}>
      <List component="nav" sx={{ width: '100%' }}>
        {rootConfig && (
          <ConfigTreeNode 
            config={rootConfig} 
            onSelect={onSelectConfig}
            selectedConfig={selectedConfig}
          />
        )}
      </List>
    </Paper>
  );
}
