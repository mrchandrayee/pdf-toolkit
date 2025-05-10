import React, { useState } from 'react';
import { 
  TextField, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Grid, 
  Button, 
  Box, 
  Typography, 
  Alert,
  CircularProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import PDFToolWrapper from '../PDFToolWrapper';
import api from '../../api/pdfAPI';
import { DownloadOutlined, Link as LinkIcon, CheckCircle } from '@mui/icons-material';
import { trackEvent } from '../Analytics';

const WebpageToPDF = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    url: '',
    pageSize: 'A4',
    orientation: 'Portrait'
  });

  // Tool configuration
  const toolName = "Convert Webpage to PDF";
  const toolDescription = "Transform any website into a downloadable PDF document. Perfect for offline reading, archiving, or printing web content.";
  
  // Tool specific configuration for sidebar
  const toolConfig = {
    instructions: [
      "Enter the complete URL of the webpage you want to convert (include https://)",
      "Select the desired page size for your PDF",
      "Choose between portrait or landscape orientation",
      "Click \"Process\" to convert the webpage to PDF",
      "Download your PDF once processing is complete"
    ],
    infoContent: "Some websites may block conversion or have restricted content. Dynamic content and JavaScript interactions might not be captured perfectly. For best results, ensure the URL is correct and accessible.",
    stats: {
      usageCount: 278500,
      rating: 4.6
    }
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.url) {
      setError("Please enter a valid URL");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    // Track event
    trackEvent('webpage_to_pdf_started', { url: formData.url });
    
    try {
      const processedData = await api.webpageToPdf(
        formData.url,
        formData.pageSize,
        formData.orientation
      );
      
      setResult(processedData);
      
      // Track successful conversion
      trackEvent('webpage_to_pdf_completed', {
        pageSize: formData.pageSize,
        orientation: formData.orientation
      });
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An error occurred during processing');
      
      // Track error
      trackEvent('webpage_to_pdf_error', {
        error: err.message || 'Unknown error',
        url: formData.url
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // Tool-specific input UI
  const renderInputSection = () => (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Website URL"
            name="url"
            value={formData.url}
            onChange={handleChange}
            placeholder="https://example.com"
            variant="outlined"
            required
            helperText="Enter the complete URL including https://"
            error={!!error}
            InputProps={{
              startAdornment: <LinkIcon color="action" sx={{ mr: 1 }} />,
            }}
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth variant="outlined">
            <InputLabel id="page-size-label">Page Size</InputLabel>
            <Select
              labelId="page-size-label"
              id="pageSize"
              name="pageSize"
              value={formData.pageSize}
              onChange={handleChange}
              label="Page Size"
            >
              <MenuItem value="A4">A4</MenuItem>
              <MenuItem value="Letter">Letter</MenuItem>
              <MenuItem value="Legal">Legal</MenuItem>
              <MenuItem value="Tabloid">Tabloid</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth variant="outlined">
            <InputLabel id="orientation-label">Orientation</InputLabel>
            <Select
              labelId="orientation-label"
              id="orientation"
              name="orientation"
              value={formData.orientation}
              onChange={handleChange}
              label="Orientation"
            >
              <MenuItem value="Portrait">Portrait</MenuItem>
              <MenuItem value="Landscape">Landscape</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        
        <Grid item xs={12}>
          <Button 
            type="submit"
            variant="contained" 
            color="primary"
            fullWidth
            disabled={isProcessing || !formData.url}
            startIcon={isProcessing ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {isProcessing ? 'Converting...' : 'Convert Webpage to PDF'}
          </Button>
          
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
        </Grid>
      </Grid>
    </form>
  );

  // Tool-specific output UI
  const renderOutputSection = () => {
    if (!result) return null;
    
    return (
      <Box sx={{ textAlign: 'center' }}>
        <Alert 
          icon={<CheckCircle fontSize="inherit" />}
          severity="success" 
          sx={{ mb: 3 }}
        >
          Webpage successfully converted to PDF!
        </Alert>
        
        <Typography variant="body1" sx={{ mb: 2 }}>
          Your PDF is ready to download. Click the button below to get your file.
        </Typography>
        
        <Button
          variant="contained"
          color="success"
          startIcon={<DownloadOutlined />}
          href={result.downloadUrl}
          target="_blank"
          rel="noopener"
          sx={{ px: 4 }}
        >
          Download PDF
        </Button>
      </Box>
    );
  };

  // Tool-specific additional content
  const renderAdditionalContent = () => (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h6" gutterBottom>
        Use Cases for Webpage to PDF Conversion
      </Typography>
      
      <List>
        <ListItem>
          <ListItemIcon><CheckCircle color="success" fontSize="small" /></ListItemIcon>
          <ListItemText 
            primary="Offline Reading" 
            secondary="Save webpages to read later without an internet connection"
          />
        </ListItem>
        <ListItem>
          <ListItemIcon><CheckCircle color="success" fontSize="small" /></ListItemIcon>
          <ListItemText 
            primary="Archiving Content" 
            secondary="Preserve web content that might change or be removed"
          />
        </ListItem>
        <ListItem>
          <ListItemIcon><CheckCircle color="success" fontSize="small" /></ListItemIcon>
          <ListItemText 
            primary="Improved Printing" 
            secondary="Get better print formatting than browser print functions"
          />
        </ListItem>
        <ListItem>
          <ListItemIcon><CheckCircle color="success" fontSize="small" /></ListItemIcon>
          <ListItemText 
            primary="Documentation" 
            secondary="Create documentation from multiple web resources"
          />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <PDFToolWrapper
      toolName={toolName}
      description={toolDescription}
      inputSection={renderInputSection()}
      outputSection={result ? renderOutputSection() : null}
      additionalContent={renderAdditionalContent()}
      toolConfig={toolConfig}
    />
  );
};

export default WebpageToPDF;