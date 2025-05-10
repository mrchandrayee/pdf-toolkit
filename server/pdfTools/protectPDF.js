const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Protect a PDF with a password (encryption).
 * Returns a Promise that resolves when the process is complete.
 */
function protectPDF(inputPath, outputPath, userPassword, ownerPassword = '') {
  return new Promise((resolve, reject) => {
    try {
      // Validate input file exists
      if (!fs.existsSync(inputPath)) {
        return reject(new Error(`Input PDF file not found: ${inputPath}`));
      }
      
      // Validate password
      if (!userPassword) {
        return reject(new Error('User password is required'));
      }
      
      // Create output directory if it doesn't exist
      const outputDir = path.dirname(outputPath);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // Choose an encryption key length (e.g., 256-bit AES)
      const keyLength = '256';
      
      // qpdf command: --encrypt userpwd ownerpwd keyLength -- input.pdf output.pdf
      const args = ['--encrypt', userPassword, ownerPassword || userPassword, keyLength, '--', inputPath, outputPath];
      const proc = spawn('qpdf', args);
      
      let stdErr = '';
      
      proc.stderr.on('data', (data) => {
        stdErr += data.toString();
      });
      
      proc.on('error', (err) => {
        reject(new Error(`qpdf encryption failed: ${err.message}`));
      });
      
      proc.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`qpdf encryption failed with code ${code}: ${stdErr}`));
        } else {
          resolve(outputPath);
        }
      });
    } catch (error) {
      reject(new Error(`Failed to protect PDF: ${error.message}`));
    }
  });
}

module.exports = protectPDF;