import React from 'react';
import { 
  Box, 
  Typography, 
  Alert, 
  AlertTitle, 
  Paper, 
  Divider, 
  useTheme,
  Card,
  CardContent,
  Grid
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';

/**
 * PDFToolLayout - A consistent wrapper for all PDF tool pages
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - The main tool UI content
 * @param {string} props.toolName - The name of the tool (optional, will use URL if not provided)
 * @param {string} props.description - Short description of what the tool does
 * @param {Object[]} props.instructions - List of step instructions
 * @param {boolean} props.isPro - Whether this tool is a pro feature
 * @param {React.ReactNode} props.infoContent - Additional information to show in the sidebar
 * @param {Object} props.stats - Usage statistics about the tool
 */
const PDFToolLayout = ({ 
  children, 
  toolName,
  description,
  instructions = [], 
  isPro = false, 
  infoContent, 
  stats = { usageCount: 0, rating: 0 }
}) => {
  const theme = useTheme();

  return (
    <Grid container spacing={4}>
      {/* Main Tool Content - 2/3 width on desktop */}
      <Grid item xs={12} md={8}>
        {/* Pro Feature Banner (if applicable) */}
        {isPro && (
          <Alert 
            severity="info" 
            variant="filled"
            icon={false}
            sx={{ 
              mb: 3, 
              display: 'flex', 
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: theme.palette.primary.main,
              color: '#fff'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <AlertTitle sx={{ m: 0 }}>Pro Feature</AlertTitle>
            </Box>
            <Typography variant="body2">
              Get unlimited access with Pro Subscription
            </Typography>
          </Alert>
        )}

        {/* Main Tool UI */}
        <Box>
          {children}
        </Box>
      </Grid>

      {/* Sidebar - 1/3 width on desktop */}
      <Grid item xs={12} md={4}>
        {/* Instructions Card */}
        <Card variant="outlined" sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              How to Use {toolName}
            </Typography>
            
            <Divider sx={{ mb: 2 }} />
            
            <Box component="ol" sx={{ pl: 2, mb: 0 }}>
              {instructions.map((instruction, index) => (
                <Typography 
                  component="li" 
                  key={index}
                  variant="body2"
                  sx={{ mb: 1 }}
                >
                  {instruction}
                </Typography>
              ))}
            </Box>
          </CardContent>
        </Card>
        
        {/* Info Card */}
        {infoContent && (
          <Paper 
            variant="outlined" 
            sx={{ 
              p: 2,
              mb: 3,
              borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)', 
              borderRadius: 1,
              backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'
            }}
          >
            <Box 
              sx={{ 
                display: 'flex', 
                gap: 1, 
                alignItems: 'flex-start',
                mb: 1
              }}
            >
              <InfoIcon color="info" sx={{ fontSize: 20 }} />
              <Typography variant="subtitle2">
                Good to know
              </Typography>
            </Box>
            <Typography variant="body2">
              {infoContent}
            </Typography>
          </Paper>
        )}
        
        {/* Tool Stats */}
        {(stats?.usageCount > 0 || stats?.rating > 0) && (
          <Paper 
            variant="outlined" 
            sx={{ 
              p: 2,
              display: 'flex',
              justifyContent: 'space-around',
              borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)', 
              borderRadius: 1
            }}
          >
            {stats.usageCount > 0 && (
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" color="primary">
                  {stats.usageCount.toLocaleString()}+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Documents Processed
                </Typography>
              </Box>
            )}
            
            {stats.rating > 0 && (
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" color="primary">
                  {stats.rating.toFixed(1)}/5.0
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  User Rating
                </Typography>
              </Box>
            )}
          </Paper>
        )}
      </Grid>
    </Grid>
  );
};

export default PDFToolLayout;