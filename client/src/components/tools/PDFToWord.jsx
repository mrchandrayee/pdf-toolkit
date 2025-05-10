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
  Chip,
  FormControl,
  FormControlLabel,
  Switch,
  Alert,
  Divider
} from '@mui/material';
import { 
  PictureAsPdf, 
  Description, 
  CloudDownload,
  TextFormat,
  DevicesOutlined,
  EditOutlined
} from '@mui/icons-material';
import PDFToolkitLayout from '../PDFToolkitLayout';
import FileUpload from '../FileUpload';
import api from '../../api/pdfAPI';

const PDFToWord = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // SEO metadata for this tool
  const seoData = {
    title: 'PDF to Word Converter - Free Online Tool | PDF Toolkit',
    description: 'Convert PDF to Word documents online for free. Transform PDFs to editable DOCX files while preserving formatting with our simple conversion tool.'
  };

  // Custom fields for this tool
  const customFields = (formData, handleFormDataChange) => (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" gutterBottom>
        Conversion Options
      </Typography>
      <FormControlLabel
        control={
          <Switch
            checked={formData.preserveFormatting !== false}
            onChange={(e) => handleFormDataChange({
              target: {
                name: 'preserveFormatting',
                value: e.target.checked
              }
            })}
            name="preserveFormatting"
            color="primary"
          />
        }
        label="Preserve formatting"
      />
      <FormControlLabel
        control={
          <Switch
            checked={formData.includeImages !== false}
            onChange={(e) => handleFormDataChange({
              target: {
                name: 'includeImages',
                value: e.target.checked
              }
            })}
            name="includeImages"
            color="primary"
          />
        }
        label="Include images"
      />
      <Divider sx={{ my: 2 }} />
      <Alert severity="info" sx={{ mt: 1 }}>
        <Typography variant="body2">
          The conversion process may take longer for large files or documents with complex formatting.
        </Typography>
      </Alert>
    </Box>
  );

  const handleProcess = async ({ files, formData }) => {
    if (!files || files.length === 0) return;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const processedData = await api.pdfToWord(
        files[0],
        {
          preserveFormatting: formData.preserveFormatting !== false,
          includeImages: formData.includeImages !== false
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
      activeToolSlug="pdf-to-word"
    >
      <Box sx={{ maxWidth: '800px', mx: 'auto', px: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            PDF to Word Converter
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Convert your PDF files to editable Microsoft Word documents (.docx). Perfect for editing content, extracting text, and reusing your PDF content in other documents.
          </Typography>
        </Box>
        
        <FileUpload
          onProcess={handleProcess}
          isProcessing={isProcessing}
          result={result}
          error={error}
          customFields={customFields}
          acceptedFileTypes={{
            'application/pdf': ['.pdf']
          }}
        />

        <Box sx={{ mt: 5 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="medium">
            How to Convert PDF to Word
          </Typography>
          <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
            <List component="ol" sx={{ listStyleType: 'decimal', pl: 2 }} dense>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Upload your PDF file using the upload area above" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Adjust conversion options if needed (formatting, images)" />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary='Click "Process File" to convert your PDF' />
              </ListItem>
              <ListItem sx={{ display: 'list-item' }}>
                <ListItemText primary="Download your Word document (.docx file)" />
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
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'primary.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <TextFormat color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Format Preservation
                </Typography>
                <Typography variant="body2">
                  Maintains text formatting, fonts, and paragraph styles from your original PDF
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'success.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <EditOutlined color="success" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Full Editability
                </Typography>
                <Typography variant="body2">
                  Edit the content easily in Microsoft Word or other word processors
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%', bgcolor: 'info.lightest' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <DevicesOutlined color="info" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  Multi-Platform
                </Typography>
                <Typography variant="body2">
                  Works on all devices and with all versions of Microsoft Word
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
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Why Convert PDF to Word?
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemText primary="Edit content that was previously locked in a PDF format" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Update outdated information in your documents" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Extract content for use in other documents or presentations" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Make your documents more accessible for collaboration" />
                    </ListItem>
                  </List>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Perfect For
                  </Typography>
                  <Grid container spacing={1}>
                    <Grid item xs={6} sm={4}>
                      <Chip label="Business Reports" color="primary" variant="outlined" sx={{ width: '100%' }} />
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Chip label="Legal Documents" color="primary" variant="outlined" sx={{ width: '100%' }} />
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Chip label="Academic Papers" color="primary" variant="outlined" sx={{ width: '100%' }} />
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Chip label="Resumes/CVs" color="primary" variant="outlined" sx={{ width: '100%' }} />
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Chip label="Contracts" color="primary" variant="outlined" sx={{ width: '100%' }} />
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Chip label="Forms" color="primary" variant="outlined" sx={{ width: '100%' }} />
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Box>

        <Box sx={{ mt: 4, mb: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Alert severity="warning">
                <Typography variant="body2">
                  <strong>Note:</strong> The quality of conversion depends on the complexity of your PDF. Documents with complex layouts or specialized fonts may require minor adjustments after conversion.
                </Typography>
              </Alert>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </PDFToolkitLayout>
  );
};

export default PDFToWord;