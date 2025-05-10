import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Typography, 
  Box,
  Container,
  Paper,
  Divider
} from '@mui/material';
import {
  PictureAsPdf,
  Compress,
  MergeType,
  ImageSearch,
  BrandingWatermark,
  Lock,
  LockOpen,
  Rotate90DegreesCcw,
  ImageAspectRatio,
  ContentCut,
  FormatListNumbered,
  CollectionsBookmark,
  WebAsset,
  Speed
} from '@mui/icons-material';
import PDFToolkitLayout from './PDFToolkitLayout';

// Tool icon mapping
const getToolIcon = (name) => {
  const iconProps = { sx: { fontSize: 32, color: 'white' } };
  
  switch (name) {
    case 'compress-pdf': return <Compress {...iconProps} />;
    case 'merge-pdf': return <MergeType {...iconProps} />;
    case 'pdf-to-word': return <PictureAsPdf {...iconProps} />;
    case 'extract-pdf-images': return <ImageSearch {...iconProps} />;
    case 'pdf-overlay-watermark': return <BrandingWatermark {...iconProps} />;
    case 'protect-pdf': return <Lock {...iconProps} />;
    case 'unlock-pdf': return <LockOpen {...iconProps} />;
    case 'rotate-pdf-pages': return <Rotate90DegreesCcw {...iconProps} />;
    case 'images-to-pdf': return <ImageAspectRatio {...iconProps} />;
    case 'split-pdf': return <ContentCut {...iconProps} />;
    case 'add-page-numbers': return <FormatListNumbered {...iconProps} />;
    case 'pdf-to-images': return <CollectionsBookmark {...iconProps} />;
    case 'webpage-to-pdf': return <WebAsset {...iconProps} />;
    case 'web-optimize-pdf': return <Speed {...iconProps} />;
    default: return <PictureAsPdf {...iconProps} />;
  }
};

const HomePage = () => {
  // List of PDF tools with their descriptions
  const pdfTools = [
    { 
      id: 1, 
      name: 'Add page numbers', 
      urlSlug: 'add-page-numbers', 
      description: 'Automatically add page numbers to your PDF documents with customizable positioning and formatting.'
    },
    { 
      id: 2, 
      name: 'Compress PDF', 
      urlSlug: 'compress-pdf', 
      description: 'Reduce the size of PDF files while maintaining quality for easier sharing and storage.'
    },
    { 
      id: 3, 
      name: 'Extract PDF images', 
      urlSlug: 'extract-pdf-images', 
      description: 'Extract all images embedded in a PDF document and save them as separate image files.'
    },
    { 
      id: 4, 
      name: 'Images to PDF', 
      urlSlug: 'images-to-pdf', 
      description: 'Convert multiple image files into a professional-looking PDF document.'
    },
    { 
      id: 5, 
      name: 'JPG to PDF', 
      urlSlug: 'jpg-to-pdf', 
      description: 'Convert JPG images to PDF format for better document management and sharing.'
    },
    { 
      id: 6, 
      name: 'Merge PDF', 
      urlSlug: 'merge-pdf', 
      description: 'Combine multiple PDF documents into a single PDF file with customizable ordering.'
    },
    { 
      id: 7, 
      name: 'PDF Overlay watermark', 
      urlSlug: 'pdf-overlay-watermark', 
      description: 'Add custom text or image watermarks to your PDF documents for increased security and branding.'
    },
    { 
      id: 8, 
      name: 'PDF to images', 
      urlSlug: 'pdf-to-images', 
      description: 'Convert PDF pages into high-quality image formats like PNG, JPEG, or TIFF.'
    },
    { 
      id: 9, 
      name: 'PDF to Word', 
      urlSlug: 'pdf-to-word', 
      description: 'Convert PDF files to editable Word documents while preserving layout and formatting.'
    },
    { 
      id: 10, 
      name: 'Protect PDF', 
      urlSlug: 'protect-pdf', 
      description: 'Secure your PDF documents with password protection to control who can view or edit them.'
    },
    { 
      id: 11, 
      name: 'Remove PDF pages', 
      urlSlug: 'remove-pdf', 
      description: 'Delete specific pages from a PDF document to customize its content.'
    },
    { 
      id: 12, 
      name: 'Rotate PDF pages', 
      urlSlug: 'rotate-pdf-pages', 
      description: 'Rotate individual pages or entire PDF documents to correct their orientation.'
    },
    { 
      id: 13, 
      name: 'Split PDF', 
      urlSlug: 'split-pdf', 
      description: 'Split large PDF documents into multiple smaller files by pages or size.'
    },
    { 
      id: 14, 
      name: 'Unlock PDF', 
      urlSlug: 'unlock-pdf', 
      description: 'Remove password protection from PDF files if you have the correct password.'
    },
    { 
      id: 15, 
      name: 'Web optimize PDF', 
      urlSlug: 'web-optimize-pdf', 
      description: 'Optimize PDF files for web viewing with faster loading times and better performance.'
    },
    { 
      id: 16, 
      name: 'Webpage to PDF', 
      urlSlug: 'webpage-to-pdf', 
      description: 'Convert any webpage or URL to a professional PDF document for offline viewing and sharing.'
    }
  ];

  return (
    <PDFToolkitLayout>
      {/* Hero Section */}
      <Paper 
        elevation={0} 
        sx={{
          py: { xs: 6, md: 8 },
          px: 2,
          mb: 4,
          textAlign: 'center',
          backgroundColor: '#1976d2',
          color: 'white',
          borderRadius: 0
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
            Free Online PDF Tools
          </Typography>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Transform, edit, and manage PDF files with ease
          </Typography>
        </Container>
      </Paper>

      {/* Tools Section */}
      <Container maxWidth="md" sx={{ pb: 8 }}>
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h4" component="h2" gutterBottom fontWeight="bold">
            All PDF Tools
          </Typography>
        </Box>
        
        <Box sx={{ maxWidth: '600px', mx: 'auto' }}>
          {pdfTools.map(tool => (
            <React.Fragment key={tool.id}>
              <Box 
                component={Link}
                to={`/${tool.urlSlug}`}
                sx={{ 
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: { xs: 'center', sm: 'flex-start' },
                  textDecoration: 'none',
                  color: 'inherit',
                  py: 3,
                  '&:hover': {
                    '& .tool-icon': {
                      transform: 'scale(1.05)',
                      boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)'
                    },
                    '& .tool-title': {
                      color: 'primary.main'
                    }
                  }
                }}
              >
                <Box 
                  className="tool-icon"
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    bgcolor: '#1976d2',
                    borderRadius: '50%',
                    width: 56,
                    height: 56,
                    flexShrink: 0,
                    mb: { xs: 2, sm: 0 },
                    mr: { sm: 3 },
                    transition: 'all 0.2s ease'
                  }}
                >
                  {getToolIcon(tool.urlSlug)}
                </Box>
                <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                  <Typography 
                    variant="h6" 
                    component="h3" 
                    className="tool-title" 
                    sx={{ 
                      mb: 0.5,
                      transition: 'color 0.2s ease'
                    }}
                  >
                    {tool.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {tool.description}
                  </Typography>
                </Box>
              </Box>
              {tool.id < pdfTools.length && (
                <Divider sx={{ my: 0 }} />
              )}
            </React.Fragment>
          ))}
        </Box>
      </Container>
    </PDFToolkitLayout>
  );
};

export default HomePage;