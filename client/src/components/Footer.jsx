import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Container, Grid, Typography, Divider, IconButton, Stack } from '@mui/material';
import { Facebook, Twitter, LinkedIn, Instagram, GitHub } from '@mui/icons-material';

const Footer = ({ activeToolSlug }) => {
  const currentYear = new Date().getFullYear();
  
  // Popular tools for footer links
  const popularTools = [
    { name: 'Compress PDF', slug: 'compress-pdf' },
    { name: 'Merge PDF', slug: 'merge-pdf' },
    { name: 'PDF to Word', slug: 'pdf-to-word' },
    { name: 'Add Page Numbers', slug: 'add-page-numbers' },
    { name: 'Split PDF', slug: 'split-pdf' },
    { name: 'Unlock PDF', slug: 'unlock-pdf' }
  ];
  
  // Other product links
  const products = [
    { name: 'Online Notary', url: '#' },
    { name: 'E-Signature', url: '#' },
    { name: 'Document Management', url: '#' },
    { name: 'API Access', url: '#' }
  ];

  return (
    <Box 
      component="footer"
      sx={{
        bgcolor: 'primary.dark',
        color: 'white',
        py: 6,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              BlueNotary
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
              Professional document tools to make your work easier and more efficient.
            </Typography>
            <Stack direction="row" spacing={1}>
              <IconButton size="small" sx={{ color: 'white' }}>
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }}>
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }}>
                <LinkedIn fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }}>
                <Instagram fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }}>
                <GitHub fontSize="small" />
              </IconButton>
            </Stack>
          </Grid>
          
          {/* PDF Tools */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Popular Tools
            </Typography>
            <Box component="nav">
              {popularTools.map(tool => (
                <Typography 
                  key={tool.slug}
                  variant="body2" 
                  component={Link} 
                  to={`/${tool.slug}`}
                  sx={{ 
                    display: 'block',
                    mb: 1,
                    color: tool.slug === activeToolSlug ? 'secondary.light' : 'white',
                    opacity: tool.slug === activeToolSlug ? 1 : 0.8,
                    textDecoration: 'none',
                    '&:hover': { 
                      opacity: 1,
                      color: 'secondary.light'
                    }
                  }}
                >
                  {tool.name}
                </Typography>
              ))}
            </Box>
          </Grid>
          
          {/* Other Products */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Products
            </Typography>
            <Box component="nav">
              {products.map((product, index) => (
                <Typography 
                  key={index}
                  variant="body2"
                  component="a" 
                  href={product.url}
                  sx={{ 
                    display: 'block',
                    mb: 1,
                    color: 'white',
                    opacity: 0.8,
                    textDecoration: 'none',
                    '&:hover': { 
                      opacity: 1,
                      color: 'secondary.light'
                    }
                  }}
                >
                  {product.name}
                </Typography>
              ))}
            </Box>
          </Grid>
          
          {/* Company Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Company
            </Typography>
            <Box component="nav">
              <Typography variant="body2" component="a" href="#" sx={{ display: 'block', mb: 1, color: 'white', opacity: 0.8, textDecoration: 'none', '&:hover': { opacity: 1, color: 'secondary.light' }}}>
                About Us
              </Typography>
              <Typography variant="body2" component="a" href="#" sx={{ display: 'block', mb: 1, color: 'white', opacity: 0.8, textDecoration: 'none', '&:hover': { opacity: 1, color: 'secondary.light' }}}>
                Contact
              </Typography>
              <Typography variant="body2" component="a" href="#" sx={{ display: 'block', mb: 1, color: 'white', opacity: 0.8, textDecoration: 'none', '&:hover': { opacity: 1, color: 'secondary.light' }}}>
                Blog
              </Typography>
              <Typography variant="body2" component="a" href="#" sx={{ display: 'block', mb: 1, color: 'white', opacity: 0.8, textDecoration: 'none', '&:hover': { opacity: 1, color: 'secondary.light' }}}>
                Careers
              </Typography>
            </Box>
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.1)' }} />
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            &copy; {currentYear} BlueNotary. All rights reserved.
          </Typography>
          <Box sx={{ mt: { xs: 2, sm: 0 } }}>
            <Typography variant="body2" component="a" href="#" sx={{ mr: 2, color: 'white', opacity: 0.8, textDecoration: 'none', '&:hover': { opacity: 1 }}}>
              Privacy Policy
            </Typography>
            <Typography variant="body2" component="a" href="#" sx={{ color: 'white', opacity: 0.8, textDecoration: 'none', '&:hover': { opacity: 1 }}}>
              Terms of Service
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;