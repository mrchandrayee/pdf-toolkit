import React, { useState } from 'react';
import { Box, Typography, FormControl, InputLabel, Select, MenuItem, FormHelperText, Alert } from '@mui/material';
import PDFToolWrapper from '../PDFToolWrapper';
import FileUpload from '../FileUpload';
import { trackEvent } from '../../utils/analytics'; // Assuming analytics utility exists
import api from '../../api/pdfAPI';

const CompressPDF = () => {
  // State
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [compressionQuality, setCompressionQuality] = useState('ebook');

  // Tool name and description
  const toolName = "Compress PDF";
  const toolDescription = "Reduce PDF file size while maintaining quality. Perfect for sharing via email, uploading to websites, or saving storage space.";
  
  // Tool slug for SEO and guidance
  const toolSlug = "compress-pdf";
  
  // Handle compression quality change
  const handleQualityChange = (event) => {
    setCompressionQuality(event.target.value);
  };
  
  // Process files when submit button is clicked
  const handleProcess = async ({ files }) => {
    if (!files || files.length === 0) {
      setError("Please select a PDF file to compress");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    // Track event when user starts processing
    trackEvent('pdf_compress_started', { quality: compressionQuality });
    
    try {
      const processedData = await api.compressPdf(files[0], compressionQuality);
      setResult(processedData);
      
      // Calculate compression stats
      const originalSize = files[0].size;
      const compressedSize = processedData.fileSize;
      const compressionRatio = ((originalSize - compressedSize) / originalSize * 100).toFixed(1);
      
      // Track successful processing
      trackEvent('pdf_compress_completed', { 
        quality: compressionQuality,
        originalSize,
        compressedSize,
        compressionRatio
      });
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An error occurred during processing');
      
      // Track error
      trackEvent('pdf_compress_error', { 
        error: err.message || 'Unknown error',
        quality: compressionQuality
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // Quality options with readable descriptions for users
  const qualityOptions = [
    { value: 'screen', label: 'Screen (lowest quality, smallest size)', description: 'Best for web viewing only' },
    { value: 'ebook', label: 'eBook (medium quality)', description: 'Good balance between size and quality' },
    { value: 'printer', label: 'Printer (higher quality)', description: 'Suitable for printing' },
    { value: 'prepress', label: 'Prepress (highest quality, largest size)', description: 'For professional printing' }
  ];

  return (
    <PDFToolWrapper 
      toolName={toolName}
      description={toolDescription}
      toolSlug={toolSlug}
      inputSection={
        <Box>
          {/* Quality Selection */}
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel id="compression-quality-label">Compression Quality</InputLabel>
            <Select
              labelId="compression-quality-label"
              id="compression-quality"
              value={compressionQuality}
              onChange={handleQualityChange}
              label="Compression Quality"
            >
              {qualityOptions.map(option => (
                <MenuItem key={option.value} value={option.value}>
                  <Box>
                    <Typography variant="body1">{option.label}</Typography>
                    <Typography variant="caption" color="text.secondary">{option.description}</Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
            <FormHelperText>
              Lower quality = smaller file size, higher quality = better image resolution
            </FormHelperText>
          </FormControl>
          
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
            helperText="Select a PDF file (max 100MB)"
          />
          
          {/* Success Message with Compression Stats */}
          {result && (
            <Alert severity="success" sx={{ mt: 2 }}>
              <Typography variant="body2">
                PDF compressed successfully! {
                  result.originalSize && result.fileSize ? 
                  `File reduced from ${(result.originalSize / 1048576).toFixed(2)}MB to 
                   ${(result.fileSize / 1048576).toFixed(2)}MB 
                   (${((result.originalSize - result.fileSize) / result.originalSize * 100).toFixed(1)}% smaller)` : 
                  'Download your compressed file using the button above.'
                }
              </Typography>
            </Alert>
          )}
        </Box>
      }
      additionalContent={
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            When to Compress PDFs
          </Typography>
          
          <Box sx={{ mt: 2 }}>
            <Typography variant="body1" paragraph>
              PDF compression is particularly useful in these situations:
            </Typography>
            
            <ul>
              <li>
                <Typography variant="body1">
                  <strong>Email attachments</strong> - Most email services limit attachment sizes
                </Typography>
              </li>
              <li>
                <Typography variant="body1">
                  <strong>Website uploads</strong> - Smaller files load faster for website visitors
                </Typography>
              </li>
              <li>
                <Typography variant="body1">
                  <strong>Mobile sharing</strong> - Reduced data usage when sharing on mobile devices
                </Typography>
              </li>
              <li>
                <Typography variant="body1">
                  <strong>Storage optimization</strong> - Save disk space when archiving many PDFs
                </Typography>
              </li>
            </ul>
          </Box>
        </Box>
      }
    />
  );
};

export default CompressPDF;