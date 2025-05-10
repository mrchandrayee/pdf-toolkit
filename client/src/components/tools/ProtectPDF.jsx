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
  FormControlLabel,
  Checkbox,
  InputAdornment,
  IconButton,
  Alert,
  Button,
  Stack,
  Divider,
  CircularProgress,
  Tooltip
} from '@mui/material';
import { 
  Lock, 
  Visibility, 
  VisibilityOff, 
  SecurityOutlined,
  GppGoodOutlined,
  AdminPanelSettingsOutlined,
  UploadFile,
  DownloadOutlined,
  CheckCircle
} from '@mui/icons-material';
import PDFToolWrapper from '../PDFToolWrapper';
import { trackEvent } from '../Analytics';
import api from '../../api/pdfAPI';

const ProtectPDF = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [userPassword, setUserPassword] = useState('');
  const [ownerPassword, setOwnerPassword] = useState('');
  
  // Password visibility states
  const [showUserPassword, setShowUserPassword] = useState(false);
  const [showOwnerPassword, setShowOwnerPassword] = useState(false);
  const [useSeparateOwnerPassword, setUseSeparateOwnerPassword] = useState(false);

  // Tool configuration
  const toolName = "Protect PDF with Password";
  const toolDescription = "Add password protection to your PDF files to ensure only authorized users can access your documents. Perfect for sensitive reports, contracts, or personal documents.";
  
  // Tool specific configuration for sidebar
  const toolConfig = {
    instructions: [
      "Upload your PDF file that needs password protection",
      "Enter a strong user password that will be required to open your document",
      "(Optional) Add an owner password for advanced permissions",
      "Click \"Process File\" to secure your PDF",
      "Download your password-protected PDF file"
    ],
    infoContent: "Make sure to remember your password. If you forget it, there is no way to recover access to your protected PDF without special tools.",
    stats: {
      usageCount: 362000,
      rating: 4.9
    }
  };

  // Validate passwords
  const validatePassword = (password) => {
    return password && password.length >= 4;
  };

  // Handle file selection
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null); // Clear any previous errors
    }
  };

  // Handle user password change
  const handleUserPasswordChange = (e) => {
    const newPassword = e.target.value;
    setUserPassword(newPassword);
    
    // If not using separate owner password, keep them in sync
    if (!useSeparateOwnerPassword) {
      setOwnerPassword(newPassword);
    }
  };

  // Toggle separate owner password
  const handleToggleSeparateOwner = (e) => {
    const useOwnerPwd = e.target.checked;
    setUseSeparateOwnerPassword(useOwnerPwd);
    
    // If turning off separate owner password, sync with user password
    if (!useOwnerPwd) {
      setOwnerPassword(userPassword);
    }
  };

  // Process the file
  const handleProcessFile = async () => {
    // Validate inputs
    if (!file) {
      setError("Please select a PDF file to protect");
      return;
    }
    
    if (!validatePassword(userPassword)) {
      setError("Please enter a valid user password (minimum 4 characters)");
      return;
    }
    
    if (useSeparateOwnerPassword && !validatePassword(ownerPassword)) {
      setError("Please enter a valid owner password (minimum 4 characters)");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    // Track event
    trackEvent('protect_pdf_started', { 
      hasOwnerPassword: useSeparateOwnerPassword,
      fileSize: file.size
    });
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('password', userPassword);
      
      if (useSeparateOwnerPassword) {
        formData.append('ownerPassword', ownerPassword);
      }
      
      const processedData = await api.protectPdf(file, userPassword, useSeparateOwnerPassword ? ownerPassword : userPassword);
      setResult(processedData);
      
      // Track successful operation
      trackEvent('protect_pdf_completed', {
        fileSize: file.size
      });
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An error occurred during processing');
      
      // Track error
      trackEvent('protect_pdf_error', {
        error: err.message || 'Unknown error',
        fileSize: file.size
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  // Tool-specific input UI
  const renderInputSection = () => (
    <Box>
      {/* File Upload Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="subtitle1" gutterBottom sx={{ mb: 2 }}>
          1. Select PDF File
        </Typography>
        
        <Paper 
          variant="outlined" 
          sx={{ 
            p: 3, 
            textAlign: 'center',
            borderStyle: 'dashed',
            borderColor: file ? 'success.main' : 'divider',
            bgcolor: file ? 'success.lightest' : 'background.default',
            cursor: 'pointer'
          }}
          onClick={() => document.getElementById('pdf-file-input').click()}
        >
          <input
            id="pdf-file-input"
            type="file"
            accept=".pdf"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          
          {file ? (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
              <CheckCircle color="success" />
              <Typography>
                <strong>{file.name}</strong> ({Math.round(file.size / 1024)} KB)
              </Typography>
            </Box>
          ) : (
            <Box sx={{ py: 2 }}>
              <UploadFile sx={{ fontSize: 40, color: 'text.secondary', mb: 1 }} />
              <Typography variant="body1">
                Click to select a PDF file or drag and drop
              </Typography>
              <Typography variant="body2" color="text.secondary">
                (Maximum file size: 100MB)
              </Typography>
            </Box>
          )}
        </Paper>
      </Box>
      
      {/* Password Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="subtitle1" gutterBottom sx={{ mb: 2 }}>
          2. Set Password Protection
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <FormControl fullWidth error={userPassword && !validatePassword(userPassword)}>
              <TextField
                label="User Password"
                value={userPassword}
                onChange={handleUserPasswordChange}
                type={showUserPassword ? 'text' : 'password'}
                placeholder="Enter password for opening the document"
                variant="outlined"
                required
                error={userPassword && !validatePassword(userPassword)}
                helperText={userPassword && !validatePassword(userPassword) ? 
                  'Password must be at least 4 characters' : 
                  'Required to open the PDF document'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowUserPassword(!showUserPassword)}
                        edge="end"
                      >
                        {showUserPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={useSeparateOwnerPassword}
                  onChange={handleToggleSeparateOwner}
                  color="primary"
                />
              }
              label={
                <Typography variant="body2">
                  Use separate owner password (Advanced)
                  <Tooltip title="Owner password grants full permissions to modify the document, while user password only allows reading">
                    <IconButton size="small">
                      <AdminPanelSettingsOutlined fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Typography>
              }
            />
          </Grid>

          {useSeparateOwnerPassword && (
            <Grid item xs={12}>
              <FormControl fullWidth error={ownerPassword && !validatePassword(ownerPassword)}>
                <TextField
                  label="Owner Password"
                  value={ownerPassword}
                  onChange={(e) => setOwnerPassword(e.target.value)}
                  type={showOwnerPassword ? 'text' : 'password'}
                  placeholder="Enter owner password for full access"
                  variant="outlined"
                  error={ownerPassword && !validatePassword(ownerPassword)}
                  helperText={ownerPassword && !validatePassword(ownerPassword) ? 
                    'Password must be at least 4 characters' : 
                    'Grants full permissions to modify the document'}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle owner password visibility"
                          onClick={() => setShowOwnerPassword(!showOwnerPassword)}
                          edge="end"
                        >
                          {showOwnerPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </FormControl>
            </Grid>
          )}
        </Grid>
        
        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="body2">
            <strong>Security Tip:</strong> Use a strong password with a mix of letters, numbers, and special characters.
          </Typography>
        </Alert>
      </Box>
      
      {/* Process Button */}
      <Box sx={{ mt: 4 }}>
        <Button 
          variant="contained" 
          color="primary"
          size="large"
          fullWidth
          startIcon={isProcessing ? <CircularProgress size={20} color="inherit" /> : <Lock />}
          disabled={isProcessing || !file || !validatePassword(userPassword) || 
            (useSeparateOwnerPassword && !validatePassword(ownerPassword))}
          onClick={handleProcessFile}
        >
          {isProcessing ? 'Encrypting PDF...' : 'Protect PDF with Password'}
        </Button>
        
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </Box>
    </Box>
  );

  // Tool-specific output UI
  const renderOutputSection = () => {
    if (!result) return null;
    
    return (
      <Box sx={{ textAlign: 'center' }}>
        <Alert 
          icon={<Lock fontSize="inherit" />}
          severity="success" 
          sx={{ mb: 3 }}
        >
          PDF successfully protected with a password!
        </Alert>
        
        <Typography variant="body1" sx={{ mb: 2 }}>
          Your password-protected PDF is ready to download. Remember to store your password in a safe place.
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
          Download Protected PDF
        </Button>
      </Box>
    );
  };

  // Tool-specific additional content
  const renderAdditionalContent = () => (
    <>
      <Grid container spacing={3} sx={{ mt: 4 }}>
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Security Features
          </Typography>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <GppGoodOutlined color="primary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h6" component="h3" gutterBottom>
                Strong Encryption
              </Typography>
              <Typography variant="body2">
                Industry-standard AES-256 encryption to ensure your documents remain secure
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <AdminPanelSettingsOutlined color="success" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h6" component="h3" gutterBottom>
                Access Control
              </Typography>
              <Typography variant="body2">
                Different password levels for viewing vs. editing and modifying the document
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <SecurityOutlined color="info" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h6" component="h3" gutterBottom>
                Privacy Protection
              </Typography>
              <Typography variant="body2">
                Your files are processed securely and never stored on our servers
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" component="h2" gutterBottom>
          When to Password Protect PDFs
        </Typography>
        <Paper elevation={0} variant="outlined" sx={{ p: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Box>
                <Typography variant="subtitle1" gutterBottom>
                  Common Use Cases
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemText primary="Financial reports or statements containing sensitive data" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Legal documents and contracts with confidential information" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Personal documents such as medical records or identifications" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Intellectual property or proprietary business information" />
                  </ListItem>
                </List>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Divider orientation="vertical" sx={{ display: { xs: 'none', md: 'block' } }} />
              <Divider sx={{ display: { xs: 'block', md: 'none' }, my: 2 }} />
              <Box>
                <Typography variant="subtitle1" gutterBottom>
                  Security Tips
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemText 
                      primary="Use strong, unique passwords" 
                      secondary="Don't reuse passwords from other accounts"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Store passwords securely" 
                      secondary="Consider using a password manager"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Share passwords securely" 
                      secondary="Never send the password in the same email as the PDF"
                    />
                  </ListItem>
                </List>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </>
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

export default ProtectPDF;