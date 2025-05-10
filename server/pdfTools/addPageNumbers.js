const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');
const fs = require('fs').promises; // Using promises version for async/await

/**
 * Add page numbers to all pages of a PDF.
 */
async function addPageNumbers(inputPath, outputPath, position = 'footer-center', startNumber = 1) {
  try {
    const pdfBytes = await fs.readFile(inputPath);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const pages = pdfDoc.getPages();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontSize = 12;
    const color = rgb(0, 0, 0);
    
    pages.forEach((page, index) => {
      const pageNumber = startNumber + index;
      const text = pageNumber.toString();
      // Determine coordinates based on desired position
      let x, y;
      const { width, height } = page.getSize();
      if (position.includes('footer')) {
        y = 20; // 20 points from bottom
      } else {
        y = height - 20 - fontSize; // 20 points from top
      }
      if (position.includes('center')) {
        // center horizontally
        const textWidth = font.widthOfTextAtSize(text, fontSize);
        x = (width - textWidth) / 2;
      } else if (position.includes('right')) {
        const textWidth = font.widthOfTextAtSize(text, fontSize);
        x = width - textWidth - 40; // 40pts from right edge
      } else {
        x = 40; // 40pts from left edge for "left" alignment
      }
      page.drawText(text, { x, y, size: fontSize, font, color });
    });
    
    const pdfBytesModified = await pdfDoc.save();
    await fs.writeFile(outputPath, pdfBytesModified);
    
    return outputPath;
  } catch (error) {
    throw new Error(`Error adding page numbers: ${error.message}`);
  }
}

module.exports = addPageNumbers;