const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

/**
 * Convert PDF pages to image files (one image per page).
 * Returns a Promise that resolves when the conversion is complete.
 */
function pdfToImages(inputPath, outputPrefix, format = 'png', dpi = 150) {
  return new Promise((resolve, reject) => {
    try {
      // Validate input file exists
      if (!fs.existsSync(inputPath)) {
        return reject(new Error(`Input PDF file not found: ${inputPath}`));
      }
      
      // Create output directory if it doesn't exist
      const outputDir = path.dirname(outputPrefix);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // Ensure format is either png or jpg (jpeg)
      const fmt = format.toLowerCase() === 'jpg' ? 'jpeg' : format.toLowerCase();
      if (fmt !== 'png' && fmt !== 'jpeg') {
        return reject(new Error('Format must be either "png" or "jpg"'));
      }
      
      // Validate DPI
      const dpiNum = parseInt(dpi, 10);
      if (isNaN(dpiNum) || dpiNum < 72 || dpiNum > 1200) {
        return reject(new Error('DPI must be a number between 72 and 1200'));
      }
      
      // Use pdftoppm: e.g., "pdftoppm -png -r 150 input.pdf outputPrefix"
      const args = [];
      args.push(`-${fmt}`);              // e.g., "-png" or "-jpeg"
      args.push('-r', dpiNum.toString()); // resolution
      args.push(inputPath);
      args.push(outputPrefix);            // prefix for output files
      
      const proc = spawn('pdftoppm', args);
      
      let stdErr = '';
      
      proc.stderr.on('data', (data) => {
        stdErr += data.toString();
      });
      
      proc.on('error', (err) => {
        reject(new Error(`Error spawning pdftoppm: ${err.message}`));
      });
      
      proc.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`pdftoppm process exited with code ${code}: ${stdErr}`));
        } else {
          // Try to get a list of generated image files
          try {
            const outputDirPath = path.dirname(outputPrefix);
            const baseFilename = path.basename(outputPrefix);
            const generatedFiles = fs.readdirSync(outputDirPath)
              .filter(file => file.startsWith(baseFilename + '-') && file.endsWith(`.${fmt === 'jpeg' ? 'jpg' : fmt}`))
              .map(file => path.join(outputDirPath, file));
            
            resolve({
              success: true,
              outputDir: outputDirPath,
              generatedFiles,
              format: fmt
            });
          } catch (listErr) {
            // If we can't get the file list, just resolve with success
            resolve({
              success: true,
              outputDir: path.dirname(outputPrefix),
              format: fmt
            });
          }
        }
      });
    } catch (error) {
      reject(new Error(`Failed to convert PDF to images: ${error.message}`));
    }
  });
}

module.exports = pdfToImages;