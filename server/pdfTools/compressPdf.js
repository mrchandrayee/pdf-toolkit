const { exec } = require('child_process');
const util = require('util');
const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');
const execPromise = util.promisify(exec);

/**
 * Always use pdf-lib for compression instead of checking for Ghostscript
 */
async function checkGhostscript() {
  // Skip checking for external dependencies
  // Always return false to use the PDF-lib fallback
  return { installed: false };
}

/**
 * Basic PDF compression using pdf-lib as fallback when Ghostscript isn't available
 */
async function fallbackCompression(inputPath, outputPath) {
  try {
    console.log('Using PDF-lib for compression (no external dependencies required)');
    
    // Read the PDF
    const pdfBytes = fs.readFileSync(inputPath);
    const pdfDoc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
    
    // Save with default compression
    const compressedBytes = await pdfDoc.save({ 
      useObjectStreams: true,
      addCompression: true 
    });
    
    fs.writeFileSync(outputPath, compressedBytes);
    return outputPath;
  } catch (error) {
    throw new Error(`PDF-lib compression failed: ${error.message}`);
  }
}

/**
 * Compress a PDF using pdf-lib.
 */
async function compressPDF(inputPath, outputPath, quality = 'ebook') {
  try {
    // First check if the input file exists
    if (!fs.existsSync(inputPath)) {
      throw new Error(`Input file does not exist: ${inputPath}`);
    }
    
    // Ensure the output directory exists
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Use the fallback method without attempting to use Ghostscript
    return await fallbackCompression(inputPath, outputPath);
    
  } catch (error) {
    console.error('PDF Compression Error:', error);
    throw new Error(`PDF compression failed: ${error.message}`);
  }
}

module.exports = compressPDF;