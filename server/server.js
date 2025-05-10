// Main server.js file for PDF Toolkit
require('dotenv').config();
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const fs = require('fs');
const compression = require('compression');
const helmet = require('helmet');
const cors = require('cors');
const multer = require('multer');

// IMMEDIATE CONSOLE OUTPUT TEST - should appear immediately
console.log('IMMEDIATE OUTPUT TEST - Server starting');

// Add delayed console output test to see if timing is an issue
setTimeout(() => {
  console.log('DELAYED OUTPUT TEST - This should appear after 2 seconds');
}, 2000);

// Ensure console output is immediately visible
process.stdout.isTTY && process.stdout._handle && process.stdout._handle.setBlocking && 
  process.stdout._handle.setBlocking(true);

// Import our custom middleware and services
const logger = require('./src/middleware/logger');
const { setupSecurity } = require('./src/middleware/security');
const { startFileCleanupService } = require('./src/services/fileCleanup');

// Console message to show the server is starting up
console.log('=============================================');
console.log('PDF Toolkit Server starting up...');
console.log('=============================================');

// Import routes
const pdfRoutes = require('./src/routes/pdfRoutes');
const systemRoutes = require('./src/routes/systemRoutes');

// ==========================================
// Setup Express app
// ==========================================
const app = express();
const PORT = 5000; // Force port 5000 explicitly

// Create uploads and downloads directories if they don't exist
const uploadDir = path.join(__dirname, 'public', 'uploads');
const downloadDir = path.join(__dirname, 'public', 'downloads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E16).toString(16);
    cb(null, 'file-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10 MB limit
  }
});

// ==========================================
// Middleware
// ==========================================
app.use(compression()); // Compress all responses
app.use(helmet()); // Security middleware
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Enable CORS for all routes
app.use(cors());

// Setup security middleware
setupSecurity(app);

// Setup logging middleware
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// ==========================================
// Routes
// ==========================================
app.use('/api/pdf', pdfRoutes);
app.use('/api/system', systemRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'PDF Toolkit API is running' });
});

// Handle 404s
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use((err, req, res, next) => {
  // Log the error
  logger.error({
    message: err.message,
    stack: err.stack,
    method: req.method,
    url: req.url,
    ip: req.ip
  });

  // Handle Multer errors
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 10MB.' });
    }
    return res.status(400).json({ error: `Upload error: ${err.message}` });
  }

  // Send error response
  res.status(err.status || 500).json({
    error: err.message || 'Something went wrong!'
  });
});

// ==========================================
// Start file cleanup service
// ==========================================
startFileCleanupService([uploadDir, downloadDir]);

// ==========================================
// Start server
// ==========================================
const server = app.listen(PORT, () => {
  logger.info(`PDF Toolkit server started and running on port ${PORT}`);
  logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('=============================================');
  console.log(`PDF Toolkit server started on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('Server URL: http://localhost:' + PORT);
  console.log('=============================================');
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Error: Port ${PORT} is already in use. Please free up the port and try again.`);
    logger.error(`Port ${PORT} is already in use`, { error: err.message });
  } else {
    console.error(`Failed to start server: ${err.message}`);
    logger.error(`Failed to start server`, { error: err.message, stack: err.stack });
  }
  process.exit(1);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
  });
});

module.exports = app; // Export for testing