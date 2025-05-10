const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Rotate specific pages in a PDF by a given angle.
 * Returns a Promise that resolves when the process is complete.
 */
function rotatePDFPages(inputPath, outputPath, pageRange, angle) {
  return new Promise((resolve, reject) => {
    try {
      // Validate input file exists
      if (!fs.existsSync(inputPath)) {
        return reject(new Error(`Input PDF file not found: ${inputPath}`));
      }
      
      // Validate rotation angle
      if (![0, 90, 180, 270].includes(Number(angle))) {
        return reject(new Error('Invalid rotation angle. Must be 0, 90, 180, or 270.'));
      }
      
      // Validate page range is provided
      if (!pageRange || typeof pageRange !== 'string') {
        return reject(new Error('Page range must be specified (e.g., "1,3-5" or "all")'));
      }
      
      // Create output directory if it doesn't exist
      const outputDir = path.dirname(outputPath);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // Convert angle to string for qpdf
      const angleStr = angle.toString();
      
      // Format the rotate argument for qpdf
      const rotateArg = `--rotate=${angleStr}:${pageRange}`;
      
      // qpdf command: qpdf input.pdf output.pdf --rotate=90:1-5
      const args = [inputPath, outputPath, rotateArg];
      const proc = spawn('qpdf', args);
      
      let stdErr = '';
      
      proc.stderr.on('data', (data) => {
        stdErr += data.toString();
      });
      
      proc.on('error', (err) => {
        reject(new Error(`qpdf rotation failed: ${err.message}`));
      });
      
      proc.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`qpdf rotation failed with code ${code}: ${stdErr}`));
        } else {
          resolve(outputPath);
        }
      });
    } catch (error) {
      reject(new Error(`Failed to rotate PDF pages: ${error.message}`));
    }
  });
}

module.exports = rotatePDFPages;