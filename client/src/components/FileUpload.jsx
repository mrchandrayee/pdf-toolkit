import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  CircularProgress, 
  Paper,
  Alert,
  AlertTitle,
  IconButton,
  Fade,
  Backdrop,
  Link,
  InputLabel
} from '@mui/material';
import {
  CloudUpload,
  FilePresent,
  Download,
  CheckCircleOutline,
  ErrorOutline
} from '@mui/icons-material';

const FileUpload = ({ 
  onProcess,
  isProcessing,
  result,
  error,
  accept = ".pdf",
  multiple = false,
  allowWatermark = false,
  customFields = null
}) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [watermarkFile, setWatermarkFile] = useState(null);
  const [formData, setFormData] = useState({});
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  const handleWatermarkFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setWatermarkFile(e.target.files[0]);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setSelectedFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleFormDataChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleProcessFile = async () => {
    if (selectedFiles.length === 0 && !formData.url) return;
    
    onProcess({
      files: selectedFiles,
      watermarkFile,
      formData
    });
  };

  return (
    <Box>
      {/* File Upload Area */}
      <Paper 
        variant="outlined"
        sx={{
          border: '2px dashed',
          borderColor: dragActive ? 'primary.main' : 'divider',
          borderRadius: 2,
          mb: 3,
          p: { xs: 3, sm: 4, md: 6 },
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          bgcolor: dragActive ? 'action.hover' : 'background.paper',
          '&:hover': {
            borderColor: 'primary.main',
            bgcolor: 'action.hover'
          }
        }}
        onClick={() => document.getElementById('file-upload').click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {selectedFiles.length > 0 ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <FilePresent 
              sx={{ 
                fontSize: { xs: 42, sm: 48 },
                mb: 2,
                color: 'primary.main'
              }}
            />
            <Typography 
              variant="h6" 
              sx={{ 
                mb: 1,
                wordBreak: 'break-all',
                px: 2,
                fontWeight: 'medium'
              }}
            >
              {selectedFiles.length === 1 
                ? selectedFiles[0].name 
                : `${selectedFiles.length} files selected`}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Click to select different file(s)
            </Typography>
          </Box>
        ) : (
          <Box>
            <CloudUpload 
              sx={{ 
                fontSize: { xs: 42, sm: 48 },
                mb: 2,
                color: 'text.secondary'
              }}
            />
            <Typography 
              variant="h6" 
              sx={{ mb: 1, fontWeight: 'medium' }}
            >
              Drag and drop your file(s) here
            </Typography>
            <Typography variant="body2" color="text.secondary">
              or click to browse
            </Typography>
          </Box>
        )}
        <input
          id="file-upload"
          type="file"
          style={{ display: 'none' }}
          onChange={handleFileChange}
          accept={accept}
          multiple={multiple}
        />
      </Paper>

      {/* Watermark file upload (if enabled) */}
      {allowWatermark && (
        <Box sx={{ mb: 3 }}>
          <InputLabel 
            sx={{ 
              mb: 1, 
              fontWeight: 'medium', 
              fontSize: '0.875rem' 
            }}
          >
            Watermark Image
          </InputLabel>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { sm: 'center' },
            gap: { xs: 1, sm: 2 }
          }}>
            <Button
              variant="outlined"
              component="label"
              startIcon={<CloudUpload />}
              size="small"
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              Select Image
              <input
                type="file"
                hidden
                onChange={handleWatermarkFileChange}
                accept="image/*"
              />
            </Button>
            {watermarkFile && (
              <Typography 
                variant="body2" 
                color="success.main"
                sx={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}
              >
                {watermarkFile.name} selected
              </Typography>
            )}
          </Box>
        </Box>
      )}

      {/* Custom form fields (if provided) */}
      {customFields && (
        <Box sx={{ mb: 3 }}>
          {customFields(formData, handleFormDataChange)}
        </Box>
      )}

      {/* Process button */}
      {(selectedFiles.length > 0 || formData.url) && (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleProcessFile}
            disabled={isProcessing}
            sx={{ 
              px: 4, 
              py: 1,
              width: { xs: '100%', sm: 'auto' },
              fontSize: { xs: '1rem', sm: '1.1rem' }
            }}
          >
            {isProcessing ? 'Processing...' : 'Process File(s)'}
          </Button>
        </Box>
      )}

      {/* Processing Status */}
      <Backdrop
        sx={{ 
          color: '#fff', 
          zIndex: (theme) => theme.zIndex.drawer + 1 
        }}
        open={isProcessing}
      >
        <Paper 
          sx={{ 
            p: 3, 
            display: 'flex', 
            alignItems: 'center',
            gap: 2, 
            borderRadius: 2,
            maxWidth: 'sm',
            mx: 2
          }}
        >
          <CircularProgress color="primary" size={30} />
          <Typography variant="h6">Processing...</Typography>
        </Paper>
      </Backdrop>

      {/* Result */}
      <Fade in={Boolean(result)}>
        <Box>
          {result && (
            <Alert 
              severity="success" 
              sx={{ 
                mt: 3,
                py: 2
              }}
              icon={<CheckCircleOutline fontSize="inherit" />}
            >
              <AlertTitle sx={{ fontWeight: 'medium' }}>Success!</AlertTitle>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {result.message}
              </Typography>
              {result.downloadUrl && (
                <Button
                  variant="contained"
                  color="success"
                  size="medium"
                  href={result.downloadUrl}
                  download={result.downloadUrl.split('/').pop()}
                  startIcon={<Download />}
                  sx={{ mt: 1 }}
                >
                  Download Result
                </Button>
              )}
            </Alert>
          )}
        </Box>
      </Fade>

      {/* Error */}
      <Fade in={Boolean(error)}>
        <Box>
          {error && (
            <Alert 
              severity="error"
              sx={{ mt: 3 }}
              icon={<ErrorOutline fontSize="inherit" />}
            >
              <AlertTitle sx={{ fontWeight: 'medium' }}>Error</AlertTitle>
              <Typography variant="body2">
                {error}
              </Typography>
            </Alert>
          )}
        </Box>
      </Fade>
    </Box>
  );
};

export default FileUpload;