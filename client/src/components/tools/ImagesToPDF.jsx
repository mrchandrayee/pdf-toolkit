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
  FormControlLabel,
  Checkbox,
  TextField
} from '@mui/material';
import { ImageOutlined, PictureAsPdfOutlined, ImageAspectRatio, FormatSize, Palette } from '@mui/icons-material';
import PDFToolkitLayout from '../PDFToolkitLayout';
import FileUpload from '../FileUpload';
import api from '../../api/pdfAPI';

const ImagesToPDF = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // SEO metadata for this tool
  const seoData = {
    title: 'Convert Images to PDF - Free Online Tool | PDF Toolkit',
    description: 'Convert JPG, PNG, and other image formats to PDF quickly and easily. Combine multiple images into a professional PDF document with our free online tool.'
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
              Choose the size of the PDF pages
            </FormHelperText>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth variant="outlined">
            <InputLabel id="orientation-label">Orientation</InputLabel>
            <Select
              labelId="orientation-label"
              name="orientation"
              value={formData.orientation || 'auto'}
              onChange={handleFormDataChange}
              label="Orientation"
            >
              <MenuItem value="auto">Automatic (based on image)</MenuItem>
              <MenuItem value="portrait">Portrait</MenuItem>
              <MenuItem value="landscape">Landscape</MenuItem>
            </Select>
            <FormHelperText>
              Choose the orientation of the PDF pages
            </FormHelperText>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth>
            <TextField
              name="margin"
              label="Margin (mm)"
              value={formData.margin || '10'}
              onChange={handleFormDataChange}
              type="number"
              inputProps={{ min: 0, max: 50 }}
            />
            <FormHelperText>
              Set the margin around your images (0-50mm)
            </FormHelperText>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <FormControlLabel
            control={
              <Checkbox
                checked={formData.fitToPage || false}
                onChange={(e) => handleFormDataChange({
                  target: {
                    name: 'fitToPage',
                    value: e.target.checked
                  }
                })}
                name="fitToPage"
              />
            }
            label="Fit images to page (maintain aspect ratio)"
          />
        </Grid>
      </Grid>
    </Box>
  );

  const handleProcess = async ({ files, formData }) => {
    if (!files || files.length === 0) return;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const processedData = await api.imagesToPdf(
        files,
        {
          pageSize: formData.pageSize || 'a4',
          orientation: formData.orientation || 'auto',
          margin: formData.margin || '10',
          fitToPage: formData.fitToPage || false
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
      activeToolSlug="images-to-pdf"
    >
      <Box sx={{ maxWidth: '800px', mx: 'auto', px: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Images to PDF
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Convert your images (JPG, PNG, GIF, BMP) into a professional PDF document. Perfect for creating photo albums, reports, or archiving images.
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
            'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.tiff']
          }}
        />

        <Box sx={{ mt: 5 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            How to Convert Images to PDF
          </Typography>
          <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
            <List component="ol" sx={{ listStyleType: 'decimal', pl: 2 }} dense>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Upload one or multiple image files using the upload area above" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Configure page settings (size, orientation, margins)" />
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
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', bgcolor: 'primary.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <ImageOutlined color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Multiple Formats
                </Typography>
                <Typography variant="body2">
                  Supports JPG, PNG, GIF, BMP, WebP, and TIFF formats
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', bgcolor: 'info.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <ImageAspectRatio color="info" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Custom Sizing
                </Typography>
                <Typography variant="body2">
                  Choose from multiple page sizes and orientations
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', bgcolor: 'success.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <FormatSize color="success" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Adjustable Margins
                </Typography>
                <Typography variant="body2">
                  Control the spacing around your images in the PDF
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', bgcolor: 'secondary.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <PictureAsPdfOutlined color="secondary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Bulk Conversion
                </Typography>
                <Typography variant="body2">
                  Convert multiple images at once into a single PDF
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            Common Uses
          </Typography>
          <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={6} sm={4}>
                <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                  <Typography variant="body2" fontWeight="medium">Photo Albums</Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={4}>
                <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                  <Typography variant="body2" fontWeight="medium">Portfolios</Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={4}>
                <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                  <Typography variant="body2" fontWeight="medium">Presentations</Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={4}>
                <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                  <Typography variant="body2" fontWeight="medium">Reports</Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={4}>
                <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                  <Typography variant="body2" fontWeight="medium">Archiving</Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={4}>
                <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 1, textAlign: 'center', boxShadow: 1 }}>
                  <Typography variant="body2" fontWeight="medium">Product Catalogs</Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Box>
      </Box>
    </PDFToolkitLayout>
  );
};

export default ImagesToPDF;