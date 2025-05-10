const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Remove the password protection from a PDF.
 * Returns a Promise that resolves when the process is complete.
 */
function unlockPDF(inputPath, outputPath, password) {
  return new Promise((resolve, reject) => {
    try {
      // Validate input file exists
      if (!fs.existsSync(inputPath)) {
        return reject(new Error(`Input PDF file not found: ${inputPath}`));
      }
      
      // Validate password
      if (!password) {
        return reject(new Error('Password is required to unlock the PDF'));
      }
      
      // Create output directory if it doesn't exist
      const outputDir = path.dirname(outputPath);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // qpdf command: --password=<pass> --decrypt input.pdf output.pdf
      const args = [`--password=${password}`, '--decrypt', inputPath, outputPath];
      const proc = spawn('qpdf', args);
      
      let stdErr = '';
      
      proc.stderr.on('data', (data) => {
        stdErr += data.toString();
      });
      
      proc.on('error', (err) => {
        reject(new Error(`qpdf decryption failed: ${err.message}`));
      });
      
      proc.on('close', (code) => {
        if (code !== 0) {
          if (stdErr.includes('invalid password')) {
            reject(new Error('Invalid password provided for the PDF'));
          } else {
            reject(new Error(`qpdf decryption failed with code ${code}: ${stdErr}`));
          }
        } else {
          resolve(outputPath);
        }
      });
    } catch (error) {
      reject(new Error(`Failed to unlock PDF: ${error.message}`));
    }
  });
}

module.exports = unlockPDF;