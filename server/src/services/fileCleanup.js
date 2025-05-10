const fs = require('fs').promises;
const path = require('path');
const logger = require('../middleware/logger');

// Time after which files should be deleted (in milliseconds)
const FILE_EXPIRY_TIME = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Checks if a file is older than the expiry time
 * @param {string} filePath Path to the file
 * @returns {Promise<boolean>} True if file should be deleted
 */
async function isFileExpired(filePath) {
  try {
    const stats = await fs.stat(filePath);
    const fileAge = Date.now() - stats.mtime.getTime();
    return fileAge > FILE_EXPIRY_TIME;
  } catch (error) {
    logger.error(`Error checking file expiry: ${error.message}`, { filePath });
    return false;
  }
}

/**
 * Cleans up old files from the specified directory
 * @param {string} directory Directory to clean
 * @returns {Promise<number>} Number of files deleted
 */
async function cleanDirectory(directory) {
  try {
    const files = await fs.readdir(directory);
    let deletedCount = 0;

    await Promise.all(files.map(async (file) => {
      const filePath = path.join(directory, file);
      
      // Get file stats
      try {
        const stats = await fs.stat(filePath);
        
        // Skip directories
        if (stats.isDirectory()) {
          return;
        }
        
        // Check if file is expired
        if (await isFileExpired(filePath)) {
          await fs.unlink(filePath);
          deletedCount++;
          logger.info(`Deleted expired file: ${filePath}`);
        }
      } catch (err) {
        logger.error(`Error processing file ${filePath}:`, err);
      }
    }));

    logger.info(`Cleaned up ${deletedCount} expired files from ${directory}`);
    return deletedCount;
  } catch (error) {
    logger.error(`Error cleaning directory ${directory}:`, error);
    return 0;
  }
}

/**
 * Starts the file cleanup service that runs periodically
 * @param {Array<string>} directories List of directories to clean
 * @param {number} interval Interval in milliseconds between cleanup runs
 */
function startFileCleanupService(directories, interval = 3600000) { // Default: every hour
  // Run cleanup immediately when server starts
  directories.forEach(dir => {
    cleanDirectory(dir).catch(err => {
      logger.error(`Initial cleanup failed for directory ${dir}:`, err);
    });
  });
  
  // Schedule periodic cleanup
  setInterval(() => {
    directories.forEach(dir => {
      cleanDirectory(dir).catch(err => {
        logger.error(`Scheduled cleanup failed for directory ${dir}:`, err);
      });
    });
  }, interval);
  
  logger.info(`File cleanup service started for directories: ${directories.join(', ')}`);
}

module.exports = {
  startFileCleanupService,
  cleanDirectory
};