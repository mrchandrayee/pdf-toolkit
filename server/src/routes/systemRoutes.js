const express = require('express');
const router = express.Router();
const os = require('os');
const fs = require('fs');
const path = require('path');
const logger = require('../middleware/logger');

// System health check endpoint
router.get('/health', (req, res) => {
  const healthData = {
    status: 'ok',
    uptime: process.uptime(),
    timestamp: Date.now(),
    memory: {
      total: Math.round(os.totalmem() / 1024 / 1024),
      free: Math.round(os.freemem() / 1024 / 1024),
      usage: Math.round((os.totalmem() - os.freemem()) / os.totalmem() * 100)
    },
    cpuLoad: os.loadavg(),
    hostname: os.hostname()
  };
  
  // Check if uploads and downloads directories are accessible
  try {
    const uploadDir = path.join(__dirname, '../../public/uploads');
    const downloadDir = path.join(__dirname, '../../public/downloads');
    
    fs.accessSync(uploadDir, fs.constants.R_OK | fs.constants.W_OK);
    fs.accessSync(downloadDir, fs.constants.R_OK | fs.constants.W_OK);
    
    // Add storage info
    healthData.storage = {
      uploads: {
        accessible: true,
        path: uploadDir
      },
      downloads: {
        accessible: true,
        path: downloadDir
      }
    };
  } catch (error) {
    healthData.status = 'degraded';
    healthData.error = 'File storage directories not accessible';
    
    logger.error('Health check failed: Storage directories not accessible', {
      error: error.message,
      stack: error.stack
    });
  }
  
  // Return appropriate status code based on health status
  res.status(healthData.status === 'ok' ? 200 : 503).json(healthData);
});

// Deep health check for production monitoring
router.get('/health/deep', async (req, res) => {
  try {
    const healthData = {
      status: 'ok',
      uptime: process.uptime(),
      timestamp: Date.now(),
      memory: {
        total: Math.round(os.totalmem() / 1024 / 1024),
        free: Math.round(os.freemem() / 1024 / 1024),
        usage: Math.round((os.totalmem() - os.freemem()) / os.totalmem() * 100)
      },
      processes: {
        pid: process.pid,
        memory: process.memoryUsage(),
        cpuUsage: process.cpuUsage()
      },
      system: {
        platform: os.platform(),
        release: os.release(),
        arch: os.arch(),
        cpus: os.cpus().length,
        loadavg: os.loadavg(),
        networkInterfaces: os.networkInterfaces()
      }
    };
    
    // Check storage directories
    const uploadDir = path.join(__dirname, '../../public/uploads');
    const downloadDir = path.join(__dirname, '../../public/downloads');
    const logsDir = path.join(__dirname, '../../logs');
    
    try {
      fs.accessSync(uploadDir, fs.constants.R_OK | fs.constants.W_OK);
      fs.accessSync(downloadDir, fs.constants.R_OK | fs.constants.W_OK);
      fs.accessSync(logsDir, fs.constants.R_OK | fs.constants.W_OK);
      
      // Get disk usage
      const getDiskSpace = (directory) => {
        // Here we would ideally use a library like diskusage,
        // but for simplicity we'll check if we can write a test file
        try {
          const testFile = path.join(directory, `.test-${Date.now()}.tmp`);
          fs.writeFileSync(testFile, 'test');
          fs.unlinkSync(testFile);
          return { writable: true };
        } catch (err) {
          return { writable: false, error: err.message };
        }
      };
      
      healthData.storage = {
        uploads: {
          accessible: true,
          path: uploadDir,
          ...getDiskSpace(uploadDir)
        },
        downloads: {
          accessible: true,
          path: downloadDir,
          ...getDiskSpace(downloadDir)
        },
        logs: {
          accessible: true,
          path: logsDir,
          ...getDiskSpace(logsDir)
        }
      };
    } catch (error) {
      healthData.status = 'degraded';
      healthData.error = 'File storage directories not accessible';
      
      logger.error('Deep health check failed: Storage directories not accessible', {
        error: error.message,
        stack: error.stack
      });
    }
    
    // Return appropriate status code
    res.status(healthData.status === 'ok' ? 200 : 503).json(healthData);
  } catch (error) {
    logger.error('Deep health check failed with exception', {
      error: error.message,
      stack: error.stack
    });
    
    res.status(500).json({
      status: 'error',
      error: 'Health check failed',
      message: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
    });
  }
});

// System information endpoint
router.get('/info', (req, res) => {
  const info = {
    name: 'PDF Toolkit API',
    version: process.env.npm_package_version || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    apiVersion: 'v1',
    endpoints: {
      health: '/api/system/health',
      deepHealth: '/api/system/health/deep',
      info: '/api/system/info',
      pdfTools: '/api/pdf/*'
    },
    supportedTools: [
      'Add Page Numbers',
      'Compress PDF',
      'Extract PDF Images',
      'Images to PDF',
      'JPG to PDF',
      'Merge PDF',
      'PDF Overlay Watermark',
      'PDF to Images',
      'PDF to Word',
      'Protect PDF',
      'Remove PDF Pages',
      'Rotate PDF Pages',
      'Split PDF',
      'Unlock PDF',
      'Web Optimize PDF',
      'Webpage to PDF'
    ]
  };
  
  res.json(info);
});

module.exports = router;