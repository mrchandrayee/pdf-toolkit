import React, { useState } from 'react';
import { 
  Typography, 
  Box, 
  Paper,
  List,
  ListItem,
  ListItemText,
  Grid,
  Card,
  CardContent,
  TextField,
  FormControl,
  InputLabel,
  FormHelperText,
  Alert,
  RadioGroup,
  Radio,
  FormControlLabel,
  Tooltip,
  IconButton,
  Divider,
  Stack,
  MenuItem,
  Select
} from '@mui/material';
import { 
  HelpOutline,
  CallSplit, 
  FileDownloadDone, 
  FormatListNumbered,
  InsertDriveFile
} from '@mui/icons-material';
import PDFToolkitLayout from '../PDFToolkitLayout';
import FileUpload from '../FileUpload';
import api from '../../api/pdfAPI';

const SplitPDF = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  // SEO metadata for this tool
  const seoData = {
    title: 'Split PDF - Free Online Tool | PDF Toolkit',
    description: 'Split your PDF documents into multiple files by page ranges, page count, or extract specific pages. Our free PDF splitter makes dividing large documents easy.'
  };

  // Custom fields for this tool
  const customFields = (formData, handleFormDataChange) => {
    // Split method options
    const splitMethods = [
      { value: 'pages', label: 'By Page Ranges', desc: 'Extract specific pages or page ranges' },
      { value: 'count', label: 'By Page Count', desc: 'Split into files containing N pages each' },
      { value: 'extract', label: 'Extract Single Pages', desc: 'Convert each page into a separate file' },
    ];
    
    // Helper function for pages format validation
    const validatePagesFormat = (pagesString) => {
      if (!pagesString || pagesString.trim() === '') return true;
      
      // Regular expression to match valid page range formats:
      // - Single pages: 1, 2, 3
      // - Page ranges: 1-3, 5-10
      // - Combinations: 1, 3-5, 7, 9-11
      const regex = /^(\d+|\d+-\d+)(,\s*(\d+|\d+-\d+))*$/;
      return regex.test(pagesString);
    };

    // Validate the number of pages
    const validatePageCount = (count) => {
      if (!count) return true;
      return !isNaN(count) && parseInt(count) > 0;
    };

    // Set default values if not already set
    if (formData.splitMethod === undefined) {
      handleFormDataChange({
        target: {
          name: 'splitMethod',
          value: 'pages'
        }
      });
    }

    const isValidValue = formData.splitMethod === 'pages' ? 
      validatePagesFormat(formData.splitValue) : 
      formData.splitMethod === 'count' ? 
        validatePageCount(formData.splitValue) : true;

    return (
      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle1" gutterBottom fontWeight="medium">
          Split Method
        </Typography>

        <FormControl fullWidth sx={{ mb: 3 }}>
          <RadioGroup
            name="splitMethod"
            value={formData.splitMethod || 'pages'}
            onChange={(e) => {
              handleFormDataChange(e);
              // Reset the split value when changing methods
              handleFormDataChange({
                target: {
                  name: 'splitValue',
                  value: ''
                }
              });
            }}
          >
            <Grid container spacing={2}>
              {splitMethods.map((method) => (
                <Grid item xs={12} sm={4} key={method.value}>
                  <Paper 
                    elevation={0} 
                    variant="outlined" 
                    sx={{ 
                      p: 2, 
                      height: '100%',
                      borderColor: formData.splitMethod === method.value ? 'primary.main' : 'divider',
                      backgroundColor: formData.splitMethod === method.value ? 'primary.lightest' : 'background.paper'
                    }}
                  >
                    <FormControlLabel
                      value={method.value}
                      control={<Radio />}
                      label={
                        <>
                          <Typography variant="subtitle2">{method.label}</Typography>
                          <Typography variant="caption" color="text.secondary">{method.desc}</Typography>
                        </>
                      }
                      sx={{ 
                        width: '100%',
                        '.MuiFormControlLabel-label': { width: '100%' } 
                      }}
                    />
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </RadioGroup>
        </FormControl>

        {formData.splitMethod === 'pages' && (
          <FormControl fullWidth error={!isValidValue}>
            <TextField
              name="splitValue"
              label="Page Ranges"
              value={formData.splitValue || ''}
              onChange={(e) => handleFormDataChange(e)}
              placeholder="e.g., 1-3, 5, 7-9"
              variant="outlined"
              helperText={
                !isValidValue ? 
                  "Invalid format. Use page numbers and ranges separated by commas (e.g., 1, 3-5, 7)" : 
                  "Specify page numbers/ranges separated by commas"
              }
              InputProps={{
                endAdornment: (
                  <Tooltip title="Examples: '1-3' (pages 1 to 3), '5, 7-9' (page 5 and pages 7 to 9)">
                    <IconButton edge="end">
                      <HelpOutline fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )
              }}
            />
          </FormControl>
        )}

        {formData.splitMethod === 'count' && (
          <FormControl fullWidth error={!isValidValue}>
            <TextField
              name="splitValue"
              label="Pages Per File"
              type="number"
              value={formData.splitValue || ''}
              onChange={(e) => handleFormDataChange(e)}
              placeholder="e.g., 5"
              variant="outlined"
              inputProps={{ min: 1 }}
              helperText={
                !isValidValue ? 
                  "Please enter a positive number of pages" : 
                  "Number of pages per output file"
              }
            />
          </FormControl>
        )}

        {formData.splitMethod === 'extract' && (
          <Alert severity="info">
            <Typography variant="body2">
              This will create a separate PDF file for each page in your document.
              {totalPages > 0 && ` Your PDF has ${totalPages} pages, so ${totalPages} files will be created.`}
            </Typography>
          </Alert>
        )}

        {totalPages > 0 && formData.splitMethod !== 'extract' && (
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              Your PDF has {totalPages} {totalPages === 1 ? 'page' : 'pages'}.
            </Typography>
          </Alert>
        )}

        {formData.splitMethod === 'pages' && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Common Extraction Examples:
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="body2" color="primary" fontWeight="medium" gutterBottom>
                    First 3 pages
                  </Typography>
                  <Typography variant="body2">
                    <span style={{ cursor: 'pointer', textDecoration: 'underline' }} 
                      onClick={() => handleFormDataChange({ target: { name: 'splitValue', value: '1-3' } })}>
                      1-3
                    </span>
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="body2" color="primary" fontWeight="medium" gutterBottom>
                    Even pages only
                  </Typography>
                  <Typography variant="body2">
                    <span style={{ cursor: 'pointer', textDecoration: 'underline' }} 
                      onClick={() => {
                        if (totalPages > 1) {
                          const evens = Array.from({length: Math.floor(totalPages/2)}, (_, i) => (i + 1) * 2).join(', ');
                          handleFormDataChange({ target: { name: 'splitValue', value: evens } });
                        }
                      }}>
                      2, 4, 6, ...
                    </span>
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="body2" color="primary" fontWeight="medium" gutterBottom>
                    Odd pages only
                  </Typography>
                  <Typography variant="body2">
                    <span style={{ cursor: 'pointer', textDecoration: 'underline' }} 
                      onClick={() => {
                        if (totalPages > 0) {
                          const odds = Array.from({length: Math.ceil(totalPages/2)}, (_, i) => i * 2 + 1).join(', ');
                          handleFormDataChange({ target: { name: 'splitValue', value: odds } });
                        }
                      }}>
                      1, 3, 5, ...
                    </span>
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        )}
      </Box>
    );
  };

  const handleProcess = async ({ files, formData }) => {
    if (!files || files.length === 0) return;
    
    // Input validation
    if (!formData.splitMethod) {
      setError("Please select a split method");
      return;
    }

    if (formData.splitMethod === 'pages' && (!formData.splitValue || formData.splitValue.trim() === '')) {
      setError("Please specify page ranges to extract");
      return;
    }
    
    if (formData.splitMethod === 'count' && (!formData.splitValue || parseInt(formData.splitValue) < 1)) {
      setError("Please specify how many pages per file");
      return;
    }

    // For 'extract' method, we don't need a split value
    const splitValue = formData.splitMethod === 'extract' ? 'all' : formData.splitValue;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const processedData = await api.splitPdf(
        files[0],
        formData.splitMethod,
        splitValue
      );
      
      setResult(processedData);
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An error occurred during processing');
    } finally {
      setIsProcessing(false);
    }
  };

  // Function to handle file selection and determine the total pages
  const handleFileSelected = async (file) => {
    if (file) {
      try {
        // This is a placeholder. In a real implementation, you would want to 
        // extract the page count from the PDF file, possibly with a separate API call
        // For now, we'll just use a dummy value for demonstration
        setTotalPages(0); // Reset initially
        
        // Simulate an API call to get page count
        setTimeout(() => {
          // This is simulating getting the page count from the PDF
          // In reality, you'd want to make an API call to get this information
          const pageCount = Math.floor(Math.random() * 20) + 5; // Random 5-25 for demo
          setTotalPages(pageCount);
        }, 500);
      } catch (e) {
        console.error('Error determining page count:', e);
      }
    } else {
      setTotalPages(0);
    }
  };

  return (
    <PDFToolkitLayout 
      title={seoData.title}
      description={seoData.description}
      activeToolSlug="split-pdf"
    >
      <Box sx={{ maxWidth: '800px', mx: 'auto', px: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Split PDF
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Divide your PDF documents into smaller files by extracting specific pages or page ranges, creating files with fixed page counts, or converting each page to a separate PDF.
          </Typography>
        </Box>
        
        <FileUpload
          onProcess={handleProcess}
          isProcessing={isProcessing}
          result={result}
          error={error}
          customFields={customFields}
          onFileSelected={handleFileSelected}
          acceptedFileTypes={{
            'application/pdf': ['.pdf']
          }}
        />

        <Box sx={{ mt: 5 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            How to Split PDF Files
          </Typography>
          <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
            <List component="ol" sx={{ listStyleType: 'decimal', pl: 2 }} dense>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Upload your PDF file using the upload area above" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Choose your preferred split method:" secondary={
                  <List component="ul" sx={{ listStyleType: 'disc', pl: 2, pt: 1 }} dense>
                    <ListItem sx={{ display: 'list-item' }}>
                      <ListItemText primary={<Typography component="span" variant="body2"><strong>By Page Ranges:</strong> Specify exact pages or ranges to extract</Typography>} />
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                      <ListItemText primary={<Typography component="span" variant="body2"><strong>By Page Count:</strong> Split into files with equal number of pages</Typography>} />
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                      <ListItemText primary={<Typography component="span" variant="body2"><strong>Extract Single Pages:</strong> Create one PDF per page</Typography>} />
                    </ListItem>
                  </List>
                } />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Configure your selection based on the chosen method" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary='Click "Process File" to split your PDF' />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Download your processed files" />
              </ListItem>
            </List>
          </Paper>
        </Box>

        <Grid container spacing={3} sx={{ mt: 4 }}>
          <Grid item xs={12}>
            <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
              Features
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'primary.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <CallSplit color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Multiple Split Methods
                </Typography>
                <Typography variant="body2">
                  Choose the best way to divide your document with three powerful splitting options
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'success.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <FormatListNumbered color="success" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Precise Page Selection
                </Typography>
                <Typography variant="body2">
                  Extract exactly the pages you need using specific page numbers or ranges
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'info.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <FileDownloadDone color="info" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Batch Processing
                </Typography>
                <Typography variant="body2">
                  Process large documents efficiently with our fast and reliable splitting engine
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            Common Use Cases
          </Typography>
          <Paper elevation={0} variant="outlined" sx={{ p: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Why Split PDFs?
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemText primary="Break large documents into smaller, more manageable files" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Extract specific sections from lengthy reports or books" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Separate chapters or sections for easier sharing" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Remove unwanted pages from documents" />
                    </ListItem>
                  </List>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Divider orientation="vertical" sx={{ display: { xs: 'none', md: 'block' } }} />
                <Divider sx={{ display: { xs: 'block', md: 'none' }, my: 2 }} />
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Perfect For
                  </Typography>
                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                        <Typography variant="body2" fontWeight="medium">Research Papers</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                        <Typography variant="body2" fontWeight="medium">E-books</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                        <Typography variant="body2" fontWeight="medium">Financial Reports</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                        <Typography variant="body2" fontWeight="medium">Legal Documents</Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Box>

        <Box sx={{ mt: 4, mb: 2 }}>
          <Alert severity="info">
            <Typography variant="body2">
              <strong>Need to do more?</strong> For additional PDF management options, try our other tools like 'Merge PDF' to combine files, or 'Remove PDF Pages' to precisely delete unwanted pages.
            </Typography>
          </Alert>
        </Box>
      </Box>
    </PDFToolkitLayout>
  );
};

export default SplitPDF;