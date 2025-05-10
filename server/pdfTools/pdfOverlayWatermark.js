const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Apply a PDF or image overlay (watermark) to each page of a PDF.
 * Returns a Promise that resolves when the process is complete.
 */
function pdfOverlayWatermark(inputPath, overlayPath, outputPath, underlay = false) {
  return new Promise((resolve, reject) => {
    try {
      // Validate input files exist
      if (!fs.existsSync(inputPath)) {
        return reject(new Error(`Input PDF file not found: ${inputPath}`));
      }
      
      if (!fs.existsSync(overlayPath)) {
        return reject(new Error(`Watermark file not found: ${overlayPath}`));
      }
      
      // Create output directory if it doesn't exist
      const outputDir = path.dirname(outputPath);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // Use qpdf with --overlay or --underlay
      const overlayFlag = underlay ? '--underlay' : '--overlay';
      
      // qpdf usage: qpdf input.pdf --overlay stamp.pdf -- output.pdf
      const args = [inputPath, overlayFlag, overlayPath, '--', outputPath];
      const proc = spawn('qpdf', args);
      
      let stdErr = '';
      
      proc.stderr.on('data', (data) => {
        stdErr += data.toString();
      });
      
      proc.on('error', (err) => {
        reject(new Error(`qpdf overlay failed: ${err.message}`));
      });
      
      proc.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`qpdf overlay failed with code ${code}: ${stdErr}`));
        } else {
          resolve(outputPath);
        }
      });
    } catch (error) {
      reject(new Error(`Failed to add watermark: ${error.message}`));
    }
  });
}

module.exports = pdfOverlayWatermark;