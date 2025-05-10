import React, { useState } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  TextField, 
  Grid,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider
} from '@mui/material';
import { 
  LooksOne, 
  LooksTwo, 
  Looks3, 
  Looks4, 
  Looks5,
  TipsAndUpdates
} from '@mui/icons-material';
import PDFToolkitLayout from '../PDFToolkitLayout';
import FileUpload from '../FileUpload';
import api from '../../api/pdfAPI';

const AddPageNumbers = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // SEO metadata for this tool
  const seoData = {
    title: 'Add Page Numbers to PDF - Free Tool | BlueNotary',
    description: 'Add custom page numbers to your PDF documents for free. No registration required, instant processing with BlueNotary\'s PDF numbering tool.'
  };

  // Custom fields for this tool using Material UI components
  const customFields = (formData, handleFormDataChange) => (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth variant="outlined" size="small">
          <InputLabel id="position-label">Position</InputLabel>
          <Select
            labelId="position-label"
            id="position"
            name="position"
            value={formData.position || 'footer-center'}
            onChange={handleFormDataChange}
            label="Position"
          >
            <MenuItem value="footer-center">Footer Center</MenuItem>
            <MenuItem value="footer-left">Footer Left</MenuItem>
            <MenuItem value="footer-right">Footer Right</MenuItem>
            <MenuItem value="header-center">Header Center</MenuItem>
            <MenuItem value="header-left">Header Left</MenuItem>
            <MenuItem value="header-right">Header Right</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Start Number"
          type="number"
          name="startNumber"
          value={formData.startNumber || '1'}
          onChange={handleFormDataChange}
          variant="outlined"
          size="small"
          InputProps={{ inputProps: { min: 1 } }}
        />
      </Grid>
    </Grid>
  );

  const handleProcess = async ({ files, formData }) => {
    if (!files || files.length === 0) return;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const processedData = await api.addPageNumbers(
        files[0],
        formData.position || 'footer-center',
        formData.startNumber || '1'
      );
      
      setResult(processedData);
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An error occurred during processing');
    } finally {
      setIsProcessing(false);
    }
  };

  // Icons for the steps
  const stepIcons = [
    <LooksOne fontSize="small" />,
    <LooksTwo fontSize="small" />,
    <Looks3 fontSize="small" />,
    <Looks4 fontSize="small" />,
    <Looks5 fontSize="small" />
  ];

  return (
    <PDFToolkitLayout 
      title={seoData.title}
      description={seoData.description}
      activeToolSlug="add-page-numbers"
    >
      <Box sx={{ maxWidth: 'md', mx: 'auto' }}>
        {/* Tool Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Add Page Numbers to PDF
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Easily add page numbers to your PDF documents. Choose the position and starting page number.
          </Typography>
        </Box>
        
        {/* File Upload Component */}
        <Paper elevation={0} variant="outlined" sx={{ p: 3, mb: 4, borderRadius: 2 }}>
          <FileUpload
            onProcess={handleProcess}
            isProcessing={isProcessing}
            result={result}
            error={error}
            customFields={customFields}
          />
        </Paper>

        {/* How-to Instructions */}
        <Paper elevation={0} variant="outlined" sx={{ p: 3, mb: 4, borderRadius: 2 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
            How to Add Page Numbers to Your PDF
          </Typography>
          <List sx={{ py: 0 }}>
            {[
              'Upload your PDF file using the upload area above',
              'Select the position for your page numbers (header or footer, left, center, or right)',
              'Choose the starting number (default is 1)',
              'Click "Process File" to add page numbers',
              'Download your new PDF with page numbers added'
            ].map((step, index) => (
              <ListItem key={index} sx={{ py: 1 }}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  {stepIcons[index]}
                </ListItemIcon>
                <ListItemText primary={step} />
              </ListItem>
            ))}
          </List>
        </Paper>
        
        {/* Pro Tip Box */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: 3, 
            borderRadius: 2,
            bgcolor: 'info.light',
            color: 'info.contrastText'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
            <TipsAndUpdates color="inherit" />
            <Box>
              <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                Pro Tip
              </Typography>
              <Typography variant="body2">
                Page numbers make your documents more professional and easier to navigate, especially for printed materials or long reports.
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Box>
    </PDFToolkitLayout>
  );
};

export default AddPageNumbers;