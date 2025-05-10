import React from 'react';
import { Helmet } from 'react-helmet';
import { Container, Box, Typography, Paper, Breadcrumbs, Link, useTheme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const PDFToolkitLayout = ({ 
  children, 
  title, 
  description, 
  activeToolSlug,
  toolName,
  toolDescription,
  icon: ToolIcon 
}) => {
  const theme = useTheme();
  
  return (
    <>
      <Helmet>
        <title>{title || `${toolName || 'PDF Tool'} - Free Online PDF Tools | BlueNotary`}</title>
        <meta 
          name="description" 
          content={description || toolDescription || 'Transform, edit, and manage PDF files online for free. Merge, split, compress, convert, and more with BlueNotary\'s comprehensive PDF toolkit.'} 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta property="og:title" content={title || `${toolName || 'PDF Tool'} - Free Online PDF Tools | BlueNotary`} />
        <meta property="og:description" content={description || toolDescription || 'Transform, edit, and manage PDF files online for free. Merge, split, compress, convert, and more with BlueNotary\'s comprehensive PDF toolkit.'} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={`https://bluenotary.com/${activeToolSlug || ''}`} />
      </Helmet>
      
      {/* Breadcrumbs navigation */}
      <Box mb={3}>
        <Breadcrumbs 
          separator={<NavigateNextIcon fontSize="small" />} 
          aria-label="breadcrumb"
        >
          <Link 
            component={RouterLink} 
            to="/" 
            color="inherit" 
            underline="hover"
          >
            Home
          </Link>
          <Link 
            component={RouterLink} 
            to="/tools" 
            color="inherit" 
            underline="hover"
          >
            PDF Tools
          </Link>
          {toolName && (
            <Typography color="text.primary">{toolName}</Typography>
          )}
        </Breadcrumbs>
      </Box>

      {/* Tool Header */}
      {toolName && (
        <Box mb={4} display="flex" alignItems="center">
          {ToolIcon && (
            <Box 
              sx={{ 
                mr: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 1.5,
                borderRadius: '50%',
                bgcolor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText
              }}
            >
              <ToolIcon fontSize="large" />
            </Box>
          )}
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {toolName}
            </Typography>
            {toolDescription && (
              <Typography variant="body1" color="text.secondary">
                {toolDescription}
              </Typography>
            )}
          </Box>
        </Box>
      )}
      
      {/* Main Content - using Paper for a card-like container with elevation */}
      <Paper 
        elevation={2} 
        sx={{ 
          p: { xs: 2, sm: 3, md: 4 },
          borderRadius: 2,
          mb: 4,
          bgcolor: theme.palette.mode === 'dark' 
            ? 'rgba(66, 66, 66, 0.8)' 
            : 'background.paper',
        }}
      >
        {children}
      </Paper>
    </>
  );
};

export default PDFToolkitLayout;