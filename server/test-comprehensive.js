// Comprehensive test server with gradual component addition
require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');

// Create a basic Express app
const app = express();
const PORT = 5000;

// Import essential middleware
console.log('1. Importing basic middleware...');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
console.log('✓ Basic middleware loaded');

// Set up directories
console.log('2. Setting up directories...');
const uploadDir = path.join(__dirname, 'public', 'uploads');
const downloadDir = path.join(__dirname, 'public', 'downloads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir, { recursive: true });
}
console.log('✓ Directories set up');

// Import logger but don't use other middleware yet
console.log('3. Importing logger...');
try {
  const logger = require('./src/middleware/logger');
  console.log('✓ Logger imported successfully');
  
  // Try importing security middleware
  console.log('4. Importing security middleware...');
  try {
    const { setupSecurity } = require('./src/middleware/security');
    console.log('✓ Security middleware imported successfully');
    
    // Try importing file cleanup service
    console.log('5. Importing file cleanup service...');
    try {
      const { startFileCleanupService } = require('./src/services/fileCleanup');
      console.log('✓ File cleanup service imported successfully');
      
      // Try importing routes
      console.log('6. Importing routes...');
      try {
        const systemRoutes = require('./src/routes/systemRoutes');
        console.log('✓ System routes imported successfully');
        
        try {
          const pdfRoutes = require('./src/routes/pdfRoutes');
          console.log('✓ PDF routes imported successfully');
          
          // Add basic routes
          app.get('/', (req, res) => {
            res.json({ message: 'Test server is running' });
          });
          
          // Use imported routes
          app.use('/api/system', systemRoutes);
          app.use('/api/pdf', pdfRoutes);
          
          console.log('7. Setting up security middleware...');
          setupSecurity(app);
          console.log('✓ Security middleware set up');
          
          console.log('8. Starting file cleanup service...');
          startFileCleanupService([uploadDir, downloadDir]);
          console.log('✓ File cleanup service started');
          
        } catch (err) {
          console.error('Failed to import PDF routes:', err);
        }
      } catch (err) {
        console.error('Failed to import system routes:', err);
      }
    } catch (err) {
      console.error('Failed to import file cleanup service:', err);
    }
  } catch (err) {
    console.error('Failed to import security middleware:', err);
  }
} catch (err) {
  console.error('Failed to import logger:', err);
}

// Start the server with detailed error handling
app.listen(PORT, () => {
  console.log('=============================================');
  console.log(`Comprehensive test server started on port ${PORT}`);
  console.log('Server URL: http://localhost:' + PORT);
  console.log('=============================================');
}).on('error', (err) => {
  console.error(`Error starting server: ${err.message}`);
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try a different port.`);
  }
});