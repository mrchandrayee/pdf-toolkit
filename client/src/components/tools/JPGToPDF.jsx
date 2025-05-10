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
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
  Switch,
  FormControlLabel,
  Alert,
  Divider
} from '@mui/material';
import { 
  ImageOutlined, 
  PictureAsPdfOutlined, 
  HighQuality, 
  Speed, 
  PhotoLibrary 
} from '@mui/icons-material';
import PDFToolkitLayout from '../PDFToolkitLayout';
import FileUpload from '../FileUpload';
import api from '../../api/pdfAPI';

const JPGToPDF = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // SEO metadata for this tool
  const seoData = {
    title: 'JPG to PDF Converter - Free Online Tool | PDF Toolkit',
    description: 'Convert JPG images to PDF quickly and easily. Create high-quality PDF documents from your JPEG photos with our free online conversion tool.'
  };

  // Custom fields for this tool
  const customFields = (formData, handleFormDataChange) => (
    <Box sx={{ mb: 2 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth variant="outlined">
            <InputLabel id="page-size-label">Page Size</InputLabel>
            <Select
              labelId="page-size-label"
              name="pageSize"
              value={formData.pageSize || 'a4'}
              onChange={handleFormDataChange}
              label="Page Size"
            >
              <MenuItem value="a4">A4 (210 × 297 mm)</MenuItem>
              <MenuItem value="letter">Letter (8.5 × 11 inches)</MenuItem>
              <MenuItem value="legal">Legal (8.5 × 14 inches)</MenuItem>
              <MenuItem value="a3">A3 (297 × 420 mm)</MenuItem>
            </Select>
            <FormHelperText>
              Select the size of your PDF document
            </FormHelperText>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth variant="outlined">
            <InputLabel id="quality-label">Image Quality</InputLabel>
            <Select
              labelId="quality-label"
              name="quality"
              value={formData.quality || 'high'}
              onChange={handleFormDataChange}
              label="Image Quality"
            >
              <MenuItem value="low">Low (smaller file size)</MenuItem>
              <MenuItem value="medium">Medium (balanced)</MenuItem>
              <MenuItem value="high">High (best quality)</MenuItem>
            </Select>
            <FormHelperText>
              Higher quality results in larger file size
            </FormHelperText>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <Divider sx={{ my: 1 }} />
          <Typography variant="subtitle2" gutterBottom>
            Layout Options
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <FormControlLabel
            control={
              <Switch
                checked={formData.oneImagePerPage || true}
                onChange={(e) => handleFormDataChange({
                  target: {
                    name: 'oneImagePerPage',
                    value: e.target.checked
                  }
                })}
                name="oneImagePerPage"
                color="primary"
              />
            }
            label="One image per page"
          />
        </Grid>
        <Grid item xs={12}>
          <FormControlLabel
            control={
              <Switch
                checked={formData.fitToPage || true}
                onChange={(e) => handleFormDataChange({
                  target: {
                    name: 'fitToPage',
                    value: e.target.checked
                  }
                })}
                name="fitToPage"
                color="primary"
              />
            }
            label="Fit images to page (maintain aspect ratio)"
          />
        </Grid>
      </Grid>
      <Alert severity="info" sx={{ mt: 2 }}>
        <Typography variant="body2">
          Supported formats: JPG/JPEG images
        </Typography>
      </Alert>
    </Box>
  );

  const handleProcess = async ({ files, formData }) => {
    if (!files || files.length === 0) return;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const processedData = await api.jpgToPdf(
        files,
        {
          pageSize: formData.pageSize || 'a4',
          quality: formData.quality || 'high',
          oneImagePerPage: formData.oneImagePerPage !== false,  // default to true
          fitToPage: formData.fitToPage !== false  // default to true
        }
      );
      
      setResult(processedData);
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An error occurred during processing');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <PDFToolkitLayout 
      title={seoData.title}
      description={seoData.description}
      activeToolSlug="jpg-to-pdf"
    >
      <Box sx={{ maxWidth: '800px', mx: 'auto', px: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            JPG to PDF Converter
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Convert your JPEG/JPG images into professional PDF documents quickly and easily. Perfect for creating photo albums, sharing images, or archiving your photos.
          </Typography>
        </Box>
        
        <FileUpload
          onProcess={handleProcess}
          isProcessing={isProcessing}
          result={result}
          error={error}
          customFields={customFields}
          multiple={true}
          acceptedFileTypes={{
            'image/jpeg': ['.jpg', '.jpeg']
          }}
        />

        <Box sx={{ mt: 5 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            How to Convert JPG to PDF
          </Typography>
          <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
            <List component="ol" sx={{ listStyleType: 'decimal', pl: 2 }} dense>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Upload one or multiple JPG images using the upload area above" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Select your preferred page size and quality settings" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Choose your layout options (one image per page, fit to page)" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary='Click "Process Files" to convert your images to PDF' />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Download your newly created PDF document" />
              </ListItem>
            </List>
          </Paper>
        </Box>

        <Grid container spacing={3} sx={{ mt: 3 }}>
          <Grid item xs={12}>
            <Typography variant="h5" component="h2" gutterBottom fontWeight="medium" sx={{ mt: 2 }}>
              Features
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'primary.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <HighQuality color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  High Quality
                </Typography>
                <Typography variant="body2">
                  Preserve the quality and clarity of your original JPG images in the PDF document
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'success.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <Speed color="success" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Fast Conversion
                </Typography>
                <Typography variant="body2">
                  Convert your JPG images to PDF format within seconds, no waiting
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'info.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <PhotoLibrary color="info" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Batch Processing
                </Typography>
                <Typography variant="body2">
                  Convert multiple JPG files to a single PDF document in one operation
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            Why Convert JPG to PDF?
          </Typography>
          <Paper elevation={0} variant="outlined" sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom>
                  Benefits
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemText primary="PDF files are universally compatible across all devices and platforms" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Organize multiple images into a single, easily shareable document" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Protect your images from unwanted editing" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Maintain professional presentation quality" />
                  </ListItem>
                </List>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom>
                  Popular Uses
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                      <Typography variant="body2" fontWeight="medium">Photo Albums</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                      <Typography variant="body2" fontWeight="medium">Portfolios</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                      <Typography variant="body2" fontWeight="medium">Documentation</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                      <Typography variant="body2" fontWeight="medium">Archiving</Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Paper>
        </Box>
      </Box>
    </PDFToolkitLayout>
  );
};

export default JPGToPDF;