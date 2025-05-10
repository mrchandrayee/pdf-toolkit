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
  FormControlLabel,
  FormLabel,
  FormHelperText,
  Alert,
  Radio,
  RadioGroup,
  Stack,
  Tooltip,
  IconButton,
  Divider,
  ButtonGroup,
  Button
} from '@mui/material';
import { 
  RotateLeft, 
  RotateRight,
  Rotate90DegreesCcw,
  Rotate90DegreesCw,
  FlipToBack,
  HelpOutline,
  SettingsBackupRestore,
  PagesTwoTone,
  GridViewOutlined
} from '@mui/icons-material';
import PDFToolkitLayout from '../PDFToolkitLayout';
import FileUpload from '../FileUpload';
import api from '../../api/pdfAPI';

const RotatePDFPages = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  // SEO metadata for this tool
  const seoData = {
    title: 'Rotate PDF Pages - Free Online Tool | PDF Toolkit',
    description: 'Rotate pages in your PDF documents to the correct orientation. Fix scanned pages, adjust layout, or create landscape views with our free PDF rotation tool.'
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
      // - Special value "all" for all pages
      const regex = /^(all|(\d+|\d+-\d+)(,\s*(\d+|\d+-\d+))*)$/i;
      return regex.test(pagesString);
    };

    const isValidFormat = validatePagesFormat(formData.pageRange);

    // Handle rotation angle buttons
    const handleRotationAngleChange = (newAngle) => {
      handleFormDataChange({
        target: {
          name: 'angle',
          value: newAngle
        }
      });
    };

    // Set default values if not already set
    if (formData.angle === undefined) {
      handleFormDataChange({
        target: {
          name: 'angle',
          value: '90'
        }
      });
    }

    return (
      <Box sx={{ mb: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" gutterBottom fontWeight="medium">
              Pages to Rotate
            </Typography>
            
            <FormControl fullWidth error={!isValidFormat}>
              <TextField
                name="pageRange"
                label="Page Range"
                value={formData.pageRange || ''}
                onChange={(e) => handleFormDataChange(e)}
                placeholder="e.g., all, 1, 3-5, 7"
                variant="outlined"
                helperText={
                  !isValidFormat ? 
                    "Invalid format. Use 'all', page numbers, or page ranges (e.g., 1, 3-5, 7)" : 
                    "Specify 'all' or page numbers/ranges separated by commas"
                }
                InputProps={{
                  endAdornment: (
                    <Tooltip title="Examples: 'all' (every page), '1' (single page), '1-3' (page range), '1, 3-5' (combination)">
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
                Quick Selection:
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={() => handleFormDataChange({ target: { name: 'pageRange', value: 'all' } })}
                >
                  All Pages
                </Button>
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={() => handleFormDataChange({ target: { name: 'pageRange', value: '1' } })}
                >
                  First Page
                </Button>
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={() => totalPages ? handleFormDataChange({ target: { name: 'pageRange', value: totalPages.toString() } }) : null}
                  disabled={!totalPages}
                >
                  Last Page
                </Button>
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={() => {
                    if (totalPages > 1) {
                      const evens = Array.from({length: Math.floor(totalPages/2)}, (_, i) => (i + 1) * 2).join(', ');
                      handleFormDataChange({ target: { name: 'pageRange', value: evens } });
                    }
                  }}
                  disabled={totalPages < 2}
                >
                  Even Pages
                </Button>
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={() => {
                    if (totalPages > 0) {
                      const odds = Array.from({length: Math.ceil(totalPages/2)}, (_, i) => i * 2 + 1).join(', ');
                      handleFormDataChange({ target: { name: 'pageRange', value: odds } });
                    }
                  }}
                  disabled={totalPages < 1}
                >
                  Odd Pages
                </Button>
              </Stack>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" gutterBottom fontWeight="medium">
              Rotation Angle
            </Typography>
            
            <Paper elevation={0} variant="outlined" sx={{ p: 3, height: 'calc(100% - 32px)' }}>
              <Stack spacing={3} alignItems="center">
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                    <Button
                      variant={formData.angle === '90' ? "contained" : "outlined"}
                      color="primary"
                      onClick={() => handleRotationAngleChange('90')}
                      startIcon={<RotateRight />}
                    >
                      90° Clockwise
                    </Button>
                    <Button
                      variant={formData.angle === '-90' ? "contained" : "outlined"}
                      color="primary"
                      onClick={() => handleRotationAngleChange('-90')}
                      startIcon={<RotateLeft />}
                    >
                      90° Counter-Clockwise
                    </Button>
                  </Stack>
                  <Stack direction="row" spacing={2}>
                    <Button
                      variant={formData.angle === '180' ? "contained" : "outlined"}
                      color="primary"
                      onClick={() => handleRotationAngleChange('180')}
                      startIcon={<FlipToBack />}
                    >
                      180° Flip
                    </Button>
                  </Stack>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                  <Box sx={{ position: 'relative', width: 140, height: 180 }}>
                    <Paper 
                      sx={{ 
                        width: '100%', 
                        height: '100%', 
                        display: 'flex', 
                        justifyContent: 'center', 
                        alignItems: 'center',
                        border: '1px solid #ccc',
                        transform: `rotate(${formData.angle}deg)`,
                        transition: 'transform 0.3s ease',
                        bgcolor: 'background.paper'
                      }}
                    >
                      <Typography 
                        variant="body1" 
                        sx={{ 
                          textAlign: 'center',
                          transform: formData.angle === '180' ? 'rotate(180deg)' : 'none'
                        }}
                      >
                        <PagesTwoTone sx={{ fontSize: 40, mb: 1 }} />
                        <Typography variant="caption" display="block">
                          Preview
                        </Typography>
                      </Typography>
                    </Paper>
                  </Box>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    );
  };

  const handleProcess = async ({ files, formData }) => {
    if (!files || files.length === 0) return;
    
    // Input validation
    if (!formData.pageRange || formData.pageRange.trim() === '') {
      setError("Please specify which pages to rotate");
      return;
    }

    if (!formData.angle) {
      setError("Please select a rotation angle");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const processedData = await api.rotatePdfPages(
        files[0],
        formData.pageRange,
        formData.angle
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
      activeToolSlug="rotate-pdf-pages"
    >
      <Box sx={{ maxWidth: '800px', mx: 'auto', px: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Rotate PDF Pages
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Adjust the orientation of pages in your PDF documents. Perfect for fixing scanned pages, preparing presentation handouts, or creating landscape views from portrait documents.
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
            How to Rotate PDF Pages
          </Typography>
          <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
            <List component="ol" sx={{ listStyleType: 'decimal', pl: 2 }} dense>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Upload your PDF file using the upload area above" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Specify which pages you want to rotate (all pages, specific pages, or page ranges)" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Select the rotation angle (90° clockwise, 90° counter-clockwise, or 180° flip)" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary='Click "Process File" to apply the rotation' />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Download your rotated PDF file" />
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
                <Rotate90DegreesCw color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Multiple Rotation Options
                </Typography>
                <Typography variant="body2">
                  Rotate pages 90°, 180°, or 270° to get the perfect orientation for your document
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'success.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <GridViewOutlined color="success" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Selective Page Rotation
                </Typography>
                <Typography variant="body2">
                  Rotate specific pages, page ranges, or the entire document as needed
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'info.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <SettingsBackupRestore color="info" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Preview Rotation
                </Typography>
                <Typography variant="body2">
                  See a preview of your rotation choice before applying it to your document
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
                    When to Rotate PDF Pages
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemText primary="Fix scanned documents with incorrect page orientation" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Create landscape pages in otherwise portrait documents" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Adjust presentation slides for better viewing" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Properly orient pages containing tables, charts, or images" />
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
                        <Typography variant="body2" fontWeight="medium">Scanned Documents</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                        <Typography variant="body2" fontWeight="medium">Presentations</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                        <Typography variant="body2" fontWeight="medium">Technical Drawings</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                        <Typography variant="body2" fontWeight="medium">Photo Albums</Typography>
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
              <strong>Tip:</strong> If you need to rotate specific pages in different directions, process your document multiple times, selecting different pages and rotation angles each time.
            </Typography>
          </Alert>
        </Box>
      </Box>
    </PDFToolkitLayout>
  );
};

export default RotatePDFPages;