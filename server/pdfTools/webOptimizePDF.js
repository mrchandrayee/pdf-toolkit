const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Linearize a PDF for fast web view.
 * Returns a Promise that resolves when the process is complete.
 */
function webOptimizePDF(inputPath, outputPath) {
  return new Promise((resolve, reject) => {
    try {
      // Validate input file exists
      if (!fs.existsSync(inputPath)) {
        return reject(new Error(`Input PDF file not found: ${inputPath}`));
      }
      
      // Create output directory if it doesn't exist
      const outputDir = path.dirname(outputPath);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // qpdf command to linearize: qpdf --linearize in.pdf out.pdf
      const args = ['--linearize', inputPath, outputPath];
      const proc = spawn('qpdf', args);
      
      let stdErr = '';
      
      proc.stderr.on('data', (data) => {
        stdErr += data.toString();
      });
      
      proc.on('error', (err) => {
        reject(new Error(`qpdf linearize failed: ${err.message}`));
      });
      
      proc.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`qpdf linearize failed with code ${code}: ${stdErr}`));
        } else {
          resolve(outputPath);
        }
      });
    } catch (error) {
      reject(new Error(`Failed to optimize PDF for web: ${error.message}`));
    }
  });
}

module.exports = webOptimizePDF;