import React, { useState } from 'react';
import { Box, Typography, Alert, Grid } from '@mui/material';
import PDFToolWrapper from '../PDFToolWrapper';
import FileUpload from '../FileUpload';
import { trackEvent } from '../../utils/analytics'; // Assuming analytics utility exists
import api from '../../api/pdfAPI';

const MergePDF = () => {
  // State
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Tool name and description
  const toolName = "Merge PDF";
  const toolDescription = "Combine multiple PDF files into a single document. Perfect for creating comprehensive reports, portfolios, or consolidated documentation.";
  
  // Tool slug for SEO and guidance
  const toolSlug = "merge-pdf";
  
  // Process files when submit button is clicked
  const handleProcess = async ({ files }) => {
    if (!files || files.length < 2) {
      setError("Please select at least two PDF files to merge");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    // Track event when user starts processing
    trackEvent('pdf_merge_started', { fileCount: files.length });
    
    try {
      const processedData = await api.mergePdf(files);
      setResult(processedData);
      
      // Track successful processing
      trackEvent('pdf_merge_completed', { 
        fileCount: files.length,
        resultSize: processedData.fileSize
      });
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An error occurred during processing');
      
      // Track error
      trackEvent('pdf_merge_error', { 
        error: err.message || 'Unknown error',
        fileCount: files.length
      });
    } finally {
      setIsProcessing(false);
    }
  };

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
            multiple={true}
            accept=".pdf"
            maxFiles={10}
            maxSize={100 * 1024 * 1024} // 100MB
            helperText="Select up to 10 PDF files (max 100MB total)"
          />
          
          {/* Success Message */}
          {result && (
            <Alert severity="success" sx={{ mt: 2 }}>
              Files merged successfully! You can download the combined PDF using the button above.
            </Alert>
          )}
        </Box>
      }
      additionalContent={
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            Common Uses for Merged PDFs:
          </Typography>
          
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={6} sm={4} md={2}>
              <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1, textAlign: 'center' }}>Financial Reports</Box>
            </Grid>
            <Grid item xs={6} sm={4} md={2}>
              <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1, textAlign: 'center' }}>Legal Documents</Box>
            </Grid>
            <Grid item xs={6} sm={4} md={2}>
              <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1, textAlign: 'center' }}>Portfolios</Box>
            </Grid>
            <Grid item xs={6} sm={4} md={2}>
              <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1, textAlign: 'center' }}>Educational Materials</Box>
            </Grid>
            <Grid item xs={6} sm={4} md={2}>
              <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1, textAlign: 'center' }}>Research Papers</Box>
            </Grid>
            <Grid item xs={6} sm={4} md={2}>
              <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1, textAlign: 'center' }}>Contracts</Box>
            </Grid>
          </Grid>
        </Box>
      }
    />
  );
};

export default MergePDF;