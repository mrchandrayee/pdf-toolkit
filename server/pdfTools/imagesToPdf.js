const { PDFDocument } = require('pdf-lib');
const fs = require('fs').promises;
const path = require('path');

/**
 * Convert multiple images into a PDF.
 */
async function imagesToPDF(imagePaths, outputPath, oneImagePerPage = true) {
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
    
    for (const imgPath of imagePaths) {
      try {
        const imageBytes = await fs.readFile(imgPath);
        let pdfImage;
        
        // Embed image according to file extension
        const fileExt = path.extname(imgPath).toLowerCase();
        if (fileExt === '.png') {
          pdfImage = await pdfDoc.embedPng(imageBytes);
        } else if (['.jpg', '.jpeg'].includes(fileExt)) {
          pdfImage = await pdfDoc.embedJpg(imageBytes);
        } else {
          console.warn(`Skipping unsupported image format: ${imgPath}`);
          continue;
        }
        
        const { width, height } = pdfImage.scale(1); // original size
        let page;
        
        if (oneImagePerPage) {
          // Create a new page matching the image dimensions
          page = pdfDoc.addPage([width, height]);
        } else {
          // If using a single page for all images, use first page or create one
          page = pdfDoc.getPages()[0] || pdfDoc.addPage();
        }
        
        // Draw the image on the page
        page.drawImage(pdfImage, { x: 0, y: 0, width, height });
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
    throw new Error(`Failed to convert images to PDF: ${error.message}`);
  }
}

module.exports = imagesToPDF;