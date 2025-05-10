import React, { useState } from 'react';
import { Box, Typography, Alert, Paper, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Speed, CheckCircle } from '@mui/icons-material';
import PDFToolWrapper from '../PDFToolWrapper';
import FileUpload from '../FileUpload';
import { trackEvent } from '../../utils/analytics'; // Assuming analytics utility exists
import api from '../../api/pdfAPI';

const WebOptimizePDF = () => {
  // State
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Tool name and description
  const toolName = "Web Optimize PDF";
  const toolDescription = "Optimize PDFs for faster web loading and online viewing. Reduce file size and optimize internal structure for improved web performance.";
  
  // Tool slug for SEO and guidance
  const toolSlug = "web-optimize-pdf";
  
  // Process files when submit button is clicked
  const handleProcess = async ({ files }) => {
    if (!files || files.length === 0) {
      setError("Please select a PDF file to optimize");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    // Track event when user starts processing
    trackEvent('pdf_web_optimize_started');
    
    try {
      const processedData = await api.webOptimizePdf(files[0]);
      setResult(processedData);
      
      // Calculate optimization stats
      const originalSize = files[0].size;
      const optimizedSize = processedData.fileSize;
      const optimizationPercentage = ((originalSize - optimizedSize) / originalSize * 100).toFixed(1);
      
      // Track successful processing
      trackEvent('pdf_web_optimize_completed', { 
        originalSize,
        optimizedSize,
        optimizationPercentage
      });
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An error occurred during optimization');
      
      // Track error
      trackEvent('pdf_web_optimize_error', { 
        error: err.message || 'Unknown error'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // Benefits of web optimization
  const webOptimizationBenefits = [
    {
      title: 'Faster Loading',
      description: 'Optimized PDFs load much faster in browsers, improving user experience'
    },
    {
      title: 'Reduced Bandwidth',
      description: 'Smaller file sizes consume less bandwidth for both you and your visitors'
    },
    {
      title: 'Better SEO',
      description: 'Page speed is a ranking factor for search engines, and faster PDFs contribute to better site performance'
    },
    {
      title: 'Improved Mobile Experience',
      description: 'Mobile users especially benefit from optimized PDFs that load quickly on slower connections'
    }
  ];

  return (
    <PDFToolWrapper 
      toolName={toolName}
      description={toolDescription}
      toolSlug={toolSlug}
      inputSection={
        <Box>
          {/* File Upload Component */}
          <FileUpload
            onProcess={handleProcess}
            isProcessing={isProcessing}
            result={result}
            error={error}
            multiple={false}
            accept=".pdf"
            maxFiles={1}
            maxSize={100 * 1024 * 1024} // 100MB
            helperText="Select a PDF file to optimize for web (max 100MB)"
          />
          
          {/* Success Message with Optimization Stats */}
          {result && (
            <Alert severity="success" sx={{ mt: 2 }}>
              <Typography variant="body2">
                PDF optimized successfully for web viewing! {
                  result.originalSize && result.fileSize ? 
                  `File reduced from ${(result.originalSize / 1048576).toFixed(2)}MB to 
                   ${(result.fileSize / 1048576).toFixed(2)}MB 
                   (${((result.originalSize - result.fileSize) / result.originalSize * 100).toFixed(1)}% smaller)` : 
                  'Download your optimized file using the button above.'
                }
              </Typography>
            </Alert>
          )}
        </Box>
      }
      additionalContent={
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            Benefits of Web-Optimized PDFs
          </Typography>
          
          <Box sx={{ mt: 2 }}>
            <List>
              {webOptimizationBenefits.map((benefit, index) => (
                <ListItem key={index} alignItems="flex-start">
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <CheckCircle color="primary" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText 
                    primary={benefit.title} 
                    secondary={benefit.description}
                    primaryTypographyProps={{ fontWeight: 'medium' }}
                  />
                </ListItem>
              ))}
            </List>
            
            <Paper elevation={0} sx={{ bgcolor: 'background.default', p: 2, mt: 2, borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary">
                <strong>Note:</strong> Web optimization restructures the PDF for web viewing while maintaining visual quality.
                This process is different from compression, which primarily focuses on reducing file size.
              </Typography>
            </Paper>
          </Box>
        </Box>
      }
    />
  );
};

export default WebOptimizePDF;