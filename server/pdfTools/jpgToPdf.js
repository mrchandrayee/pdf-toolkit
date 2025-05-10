const { PDFDocument } = require('pdf-lib');
const fs = require('fs').promises;
const path = require('path');

/**
 * Convert JPEG image(s) to a PDF.
 */
async function jpgToPDF(jpgPaths, outputPath) {
  try {
    // Create output directory if it doesn't exist
    const outputDir = path.dirname(outputPath);
    try {
      await fs.mkdir(outputDir, { recursive: true });
    } catch (dirErr) {
      // Directory already exists or can't be created
      if (dirErr.code !== 'EEXIST') {
        throw dirErr;
      }
    }
    
    const pdfDoc = await PDFDocument.create();
    const jpgFiles = Array.isArray(jpgPaths) ? jpgPaths : [jpgPaths];
    
    for (const imgPath of jpgFiles) {
      try {
        // Only proceed if it's a .jpg or .jpeg file
        const fileExt = path.extname(imgPath).toLowerCase();
        if (fileExt !== '.jpg' && fileExt !== '.jpeg') {
          console.warn(`Skipping non-JPEG file: ${imgPath}`);
          continue;
        }
        
        const imageBytes = await fs.readFile(imgPath);
        
        // Embed JPEG image
        const jpgImage = await pdfDoc.embedJpg(imageBytes);
        const { width, height } = jpgImage.scale(1);
        
        // Create a page for this image
        const page = pdfDoc.addPage([width, height]);
        page.drawImage(jpgImage, { x: 0, y: 0, width, height });
      } catch (imgError) {
        console.error(`Error processing image ${imgPath}: ${imgError.message}`);
        // Continue with other images even if one fails
      }
    }
    
    // Save the PDF
    const pdfBytes = await pdfDoc.save();
    await fs.writeFile(outputPath, pdfBytes);
    
    return outputPath;
  } catch (error) {
    throw new Error(`Failed to convert JPG to PDF: ${error.message}`);
  }
}

module.exports = jpgToPDF;