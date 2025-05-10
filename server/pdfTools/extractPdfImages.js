const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Extract images embedded in a PDF, saving them to files.
 * Returns a Promise that resolves when the extraction is complete.
 */
function extractPDFImages(inputPath, outputPrefix) {
  return new Promise((resolve, reject) => {
    try {
      // Make sure the output directory exists
      const outputDir = path.dirname(outputPrefix);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // Use pdfimages with -all to keep original image format
      const args = ['-all', inputPath, outputPrefix];
      const proc = spawn('pdfimages', args);
      
      let stdErr = '';
      
      proc.stderr.on('data', (data) => {
        stdErr += data.toString();
      });
      
      proc.on('error', (err) => {
        reject(new Error(`Error running pdfimages: ${err.message}`));
      });
      
      proc.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`pdfimages process exited with code ${code}: ${stdErr}`));
        } else {
          // The output files will be named like outputPrefix-000.jpg, outputPrefix-001.png, etc.
          // Try to get a list of extracted files
          try {
            const outputDirPath = path.dirname(outputPrefix);
            const baseFilename = path.basename(outputPrefix);
            const extractedFiles = fs.readdirSync(outputDirPath)
              .filter(file => file.startsWith(baseFilename + '-'))
              .map(file => path.join(outputDirPath, file));
            
            resolve({
              success: true,
              outputDir: outputDirPath,
              extractedFiles
            });
          } catch (err) {
            // If we can't get the file list, just resolve with success
            resolve({
              success: true,
              outputDir: path.dirname(outputPrefix)
            });
          }
        }
      });
    } catch (error) {
      reject(new Error(`Failed to extract PDF images: ${error.message}`));
    }
  });
}

module.exports = extractPDFImages;