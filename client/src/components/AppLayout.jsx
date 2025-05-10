import React from 'react';
import { useLocation, Outlet, Link } from 'react-router-dom';
import { Box, Container, Typography, Breadcrumbs, Paper, useTheme, Divider, Chip } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import Header from './Header';
import Footer from './Footer';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import HomeIcon from '@mui/icons-material/Home';

const AppLayout = ({ children, toggleDarkMode, darkMode, pageMetadata = {} }) => {
  const location = useLocation();
  const theme = useTheme();
  
  // Extract the current active tool slug from the pathname
  const activeToolSlug = location.pathname.substring(1);
  
  // Generate page title, description, and other metadata
  const title = pageMetadata.title || 
    (activeToolSlug ? `${formatToolName(activeToolSlug)} | PDF Toolkit` : 'PDF Toolkit - Free Online Tools');
  
  const description = pageMetadata.description || 
    (activeToolSlug ? `Free online tool to ${formatToolName(activeToolSlug.toLowerCase())}. No registration required.` : 
    'Free online PDF tools for merging, compressing, and manipulating PDF files. No installation or registration required.');
  
  // Format tool name for display
  function formatToolName(slug) {
    if (!slug) return '';
    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
  
  // Generate breadcrumbs based on current route
  const getBreadcrumbs = () => {
    if (!activeToolSlug) return null;
    
    return (
      <Breadcrumbs 
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
        sx={{ mb: 2 }}
      >
        <Link
          to="/"
          style={{ 
            display: 'flex', 
            alignItems: 'center',
            color: theme.palette.text.primary,
            textDecoration: 'none',
            '&:hover': {
              textDecoration: 'underline'
            }
          }}
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Home
        </Link>
        <Typography color="text.primary" sx={{ display: 'flex', alignItems: 'center' }}>
          {formatToolName(activeToolSlug)}
        </Typography>
      </Breadcrumbs>
    );
  };

  return (
    <>
      {/* SEO Metadata */}
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://bluenotary.us${location.pathname}`} />
        <link rel="canonical" href={`https://bluenotary.us${location.pathname}`} />
        {pageMetadata.extraMeta}
      </Helmet>
      
      {/* Main Layout */}
      <Box 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column',
          minHeight: '100vh',
          bgcolor: 'background.default',
          color: 'text.primary',
          transition: theme.transitions.create(['background-color', 'color'], {
            duration: theme.transitions.duration.standard,
          }),
        }}
      >
        {/* Header */}
        <Header toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
        
        {/* Main Content */}
        <Container 
          component="main" 
          maxWidth="lg" 
          sx={{ 
            flexGrow: 1,
            py: { xs: 3, md: 4 },
            px: { xs: 2, sm: 3, md: 4 }
          }}
        >
          {/* Breadcrumb Navigation */}
          {getBreadcrumbs()}
          
          {/* Tool Header */}
          {activeToolSlug && (
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" component="h1" gutterBottom>
                {formatToolName(activeToolSlug)}
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
                {description}
              </Typography>
              <Divider />
            </Box>
          )}
          
          {/* Main Content Area */}
          <Paper 
            elevation={0}
            sx={{ 
              p: { xs: 2, sm: 3 },
              borderRadius: 2,
              bgcolor: 'background.paper',
              boxShadow: theme.palette.mode === 'dark' ? 'none' : '0 1px 3px rgba(0,0,0,0.1)'
            }}
          >
            {/* Tool Tag */}
            {activeToolSlug && (
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                <Chip 
                  label="Free Tool" 
                  size="small" 
                  color="secondary"
                  sx={{ borderRadius: 1 }}
                />
              </Box>
            )}
            
            {/* Actual Content - either children or Outlet from React Router */}
            {children || <Outlet />}
          </Paper>
        </Container>
        
        {/* Footer */}
        <Footer activeToolSlug={activeToolSlug} />
      </Box>
    </>
  );
};

export default AppLayout;