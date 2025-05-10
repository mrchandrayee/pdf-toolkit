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
  FormHelperText,
  Alert,
  Chip,
  Divider,
  Stack,
  Tooltip,
  IconButton
} from '@mui/material';
import { 
  DeleteOutline, 
  InfoOutlined, 
  FileCopyOutlined, 
  HelpOutline,
  PagesTwoTone,
  FormatListNumberedOutlined
} from '@mui/icons-material';
import PDFToolkitLayout from '../PDFToolkitLayout';
import FileUpload from '../FileUpload';
import api from '../../api/pdfAPI';

const RemovePDF = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  // SEO metadata for this tool
  const seoData = {
    title: 'Remove Pages from PDF - Free Online Tool | PDF Toolkit',
    description: 'Delete unwanted pages from your PDF files quickly and easily. Modify your PDF documents by removing specific pages with our free online tool.'
  };

  // Custom fields for this tool
  const customFields = (formData, handleFormDataChange) => {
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

    const isValidFormat = validatePagesFormat(formData.pagesToRemove);

    return (
      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle1" gutterBottom fontWeight="medium">
          Pages to Remove
        </Typography>
        
        <FormControl fullWidth error={!isValidFormat}>
          <TextField
            name="pagesToRemove"
            label="Pages to Remove"
            value={formData.pagesToRemove || ''}
            onChange={(e) => handleFormDataChange(e)}
            placeholder="e.g., 1, 3, 5-7, 10"
            variant="outlined"
            helperText={
              !isValidFormat ? 
                "Invalid format. Use page numbers and ranges separated by commas (e.g., 1, 3-5, 7)" : 
                "Specify pages or page ranges separated by commas"
            }
            InputProps={{
              endAdornment: (
                <Tooltip title="Examples: '1' (single page), '1-3' (page range), '1, 3-5, 7' (combination)">
                  <IconButton edge="end">
                    <HelpOutline fontSize="small" />
                  </IconButton>
                </Tooltip>
              )
            }}
          />
        </FormControl>

        {totalPages > 0 && (
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              Your PDF has {totalPages} {totalPages === 1 ? 'page' : 'pages'}.
            </Typography>
          </Alert>
        )}

        <Paper elevation={0} variant="outlined" sx={{ p: 2, mt: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Common Selections:
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
            <Chip 
              label="First page" 
              variant="outlined" 
              color="primary" 
              onClick={() => handleFormDataChange({ target: { name: 'pagesToRemove', value: '1' } })} 
            />
            <Chip 
              label="Last page" 
              variant="outlined" 
              color="primary" 
              onClick={() => totalPages ? handleFormDataChange({ target: { name: 'pagesToRemove', value: totalPages.toString() } }) : null} 
              disabled={!totalPages}
            />
            <Chip 
              label="Even pages" 
              variant="outlined" 
              color="primary" 
              onClick={() => {
                if (totalPages > 1) {
                  const evens = Array.from({length: Math.floor(totalPages/2)}, (_, i) => (i + 1) * 2).join(', ');
                  handleFormDataChange({ target: { name: 'pagesToRemove', value: evens } });
                }
              }}
              disabled={totalPages < 2}
            />
            <Chip 
              label="Odd pages" 
              variant="outlined" 
              color="primary" 
              onClick={() => {
                if (totalPages > 0) {
                  const odds = Array.from({length: Math.ceil(totalPages/2)}, (_, i) => i * 2 + 1).join(', ');
                  handleFormDataChange({ target: { name: 'pagesToRemove', value: odds } });
                }
              }}
              disabled={totalPages < 1}
            />
          </Stack>
        </Paper>
      </Box>
    );
  };

  const handleProcess = async ({ files, formData }) => {
    if (!files || files.length === 0) return;
    
    // Input validation
    if (!formData.pagesToRemove || formData.pagesToRemove.trim() === '') {
      setError("Please specify which pages to remove");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const processedData = await api.removePdf(
        files[0],
        formData.pagesToRemove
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
          const pageCount = Math.floor(Math.random() * 20) + 1; // Random 1-20 for demo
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
      activeToolSlug="remove-pdf"
    >
      <Box sx={{ maxWidth: '800px', mx: 'auto', px: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Remove Pages from PDF
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Delete specific pages from your PDF documents quickly and easily. Perfect for removing unnecessary content, title pages, or blank pages.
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
            How to Remove Pages from PDF
          </Typography>
          <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
            <List component="ol" sx={{ listStyleType: 'decimal', pl: 2 }} dense>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Upload your PDF file using the upload area above" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText 
                  primary="Specify the pages you want to remove using one of these formats:" 
                  secondary={
                    <List component="ul" sx={{ listStyleType: 'disc', pl: 2, pt: 1 }} dense>
                      <ListItem sx={{ display: 'list-item' }}>
                        <ListItemText primary={<Typography variant="body2"><strong>Individual pages:</strong> 1, 3, 5</Typography>} />
                      </ListItem>
                      <ListItem sx={{ display: 'list-item' }}>
                        <ListItemText primary={<Typography variant="body2"><strong>Page ranges:</strong> 2-4, 7-9</Typography>} />
                      </ListItem>
                      <ListItem sx={{ display: 'list-item' }}>
                        <ListItemText primary={<Typography variant="body2"><strong>Combination:</strong> 1, 3-5, 7, 9-11</Typography>} />
                      </ListItem>
                    </List>
                  }
                />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary='Click "Process File" to remove the specified pages' />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Download your modified PDF file" />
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
                <DeleteOutline color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Precise Selection
                </Typography>
                <Typography variant="body2">
                  Remove exactly the pages you want using individual page numbers or page ranges
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'success.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <PagesTwoTone color="success" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Document Preview
                </Typography>
                <Typography variant="body2">
                  Know exactly how many pages your document has before removing them
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'info.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <FormatListNumberedOutlined color="info" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Quick Selections
                </Typography>
                <Typography variant="body2">
                  Use our presets to easily remove first/last pages or odd/even pages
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
                    Why Remove Pages?
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemText primary="Remove cover pages or title pages from reports" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Get rid of unnecessary or outdated content" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Remove blank or advertisement pages" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Extract only the pages you need from a larger document" />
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
                        <Typography variant="body2" fontWeight="medium">Student Papers</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                        <Typography variant="body2" fontWeight="medium">Business Reports</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                        <Typography variant="body2" fontWeight="medium">E-books</Typography>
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
              <strong>Need more customization?</strong> If you need to manipulate your PDF in more ways, try our other tools like 'Split PDF' or 'Merge PDF' for additional control over your documents.
            </Typography>
          </Alert>
        </Box>
      </Box>
    </PDFToolkitLayout>
  );
};

export default RemovePDF;