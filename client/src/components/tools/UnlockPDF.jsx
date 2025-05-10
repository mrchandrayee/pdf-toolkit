import React, { useState } from 'react';
import { Box, Typography, TextField, Alert, Paper, Button, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff, LockOpen } from '@mui/icons-material';
import PDFToolWrapper from '../PDFToolWrapper';
import FileUpload from '../FileUpload';
import { trackEvent } from '../../utils/analytics'; // Assuming analytics utility exists
import api from '../../api/pdfAPI';

const UnlockPDF = () => {
  // State
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  // Tool name and description
  const toolName = "Unlock PDF";
  const toolDescription = "Remove password protection from your PDF files. This tool helps you unlock secured PDF documents when you know the password.";
  
  // Tool slug for SEO and guidance
  const toolSlug = "unlock-pdf";
  
  // Handle password input
  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  // Toggle password visibility
  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Handle file selection
  const handleFileSelected = (files) => {
    if (files && files.length > 0) {
      setSelectedFile(files[0]);
      setResult(null);
      setError(null);
    }
  };
  
  // Process file with password
  const handleProcess = async () => {
    if (!selectedFile) {
      setError("Please select a PDF file to unlock");
      return;
    }
    
    if (!password) {
      setError("Please enter the password for this PDF");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    // Track event when user starts processing
    trackEvent('pdf_unlock_started');
    
    try {
      const processedData = await api.unlockPdf(selectedFile, password);
      setResult(processedData);
      
      // Track successful processing
      trackEvent('pdf_unlock_completed', { 
        fileSize: processedData.fileSize
      });
    } catch (err) {
      console.error('Processing error:', err);
      
      // Handle incorrect password specifically
      if (err.message?.includes('password') || err.message?.includes('decrypt')) {
        setError("Incorrect password. Please verify and try again.");
        
        // Track invalid password event
        trackEvent('pdf_unlock_invalid_password');
      } else {
        setError(err.message || 'An error occurred during processing');
        
        // Track general error
        trackEvent('pdf_unlock_error', { 
          error: err.message || 'Unknown error'
        });
      }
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
          {/* File Selection Component */}
          <FileUpload
            onFileSelect={handleFileSelected}
            isProcessing={isProcessing}
            result={result}
            error={error}
            multiple={false}
            accept=".pdf"
            maxFiles={1}
            maxSize={100 * 1024 * 1024} // 100MB
            helperText="Select a password-protected PDF file (max 100MB)"
            hideSubmitButton={true}
          />
          
          {/* Password Input */}
          {selectedFile && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle2" gutterBottom>
                Enter PDF Password
              </Typography>
              
              <TextField
                type={showPassword ? 'text' : 'password'}
                variant="outlined"
                fullWidth
                placeholder="Enter the password for this PDF"
                value={password}
                onChange={handlePasswordChange}
                sx={{ mb: 2 }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleTogglePasswordVisibility}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              
              <Button 
                variant="contained" 
                color="primary" 
                fullWidth 
                disabled={isProcessing || !password}
                onClick={handleProcess}
                startIcon={<LockOpen />}
              >
                {isProcessing ? 'Unlocking...' : 'Unlock PDF'}
              </Button>
            </Box>
          )}
          
          {/* Success Message */}
          {result && (
            <Alert severity="success" sx={{ mt: 2 }}>
              PDF unlocked successfully! You can download the unlocked file using the button above.
            </Alert>
          )}
        </Box>
      }
      additionalContent={
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            Important Security Information
          </Typography>
          
          <Paper elevation={0} variant="outlined" sx={{ p: 3, mt: 2 }}>
            <Typography variant="body2" paragraph>
              <strong>Security Note:</strong> This tool requires that you know the correct password for the PDF document. 
              It cannot bypass or crack unknown passwords, and it is designed to be used only when you have 
              legitimate access to the document but need an unprotected version.
            </Typography>
            
            <Typography variant="body2" paragraph>
              Common reasons to unlock a PDF include:
            </Typography>
            
            <ul>
              <li>
                <Typography variant="body2">
                  Creating a copy without password protection for easier sharing with authorized colleagues
                </Typography>
              </li>
              <li>
                <Typography variant="body2">
                  Removing restrictions on printing or editing on your own documents
                </Typography>
              </li>
              <li>
                <Typography variant="body2">
                  Integrating content into other documents when you have proper authorization
                </Typography>
              </li>
            </ul>
            
            <Typography variant="body2" color="error" sx={{ mt: 2 }}>
              Always respect copyright laws and document security put in place by others. Only use this tool on documents 
              you own or have explicit permission to modify.
            </Typography>
          </Paper>
        </Box>
      }
    />
  );
};

export default UnlockPDF;