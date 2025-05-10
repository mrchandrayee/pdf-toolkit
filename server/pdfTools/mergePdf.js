const fs = require('fs').promises;
const path = require('path');
const { PDFDocument } = require('pdf-lib');

/**
 * Merge multiple PDFs into one PDF.
 */
async function mergePDF(inputPaths, outputPath) {
  try {
    // Validate input
    if (!Array.isArray(inputPaths) || inputPaths.length === 0) {
      throw new Error('No input PDFs provided for merging');
    }
    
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
    
    // Create a new empty PDFDocument to hold the merged content
    const mergedPdf = await PDFDocument.create();
    
    // Keep track of successful merges
    let mergeCount = 0;
    
    for (const pdfPath of inputPaths) {
      try {
        // Read each PDF file into a Uint8Array
        const pdfBytes = await fs.readFile(pdfPath);
        
        // Load the PDF into a PDFDocument
        const pdf = await PDFDocument.load(pdfBytes);
        
        // Copy all pages from this PDF into the mergedPdf
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        
        // Add each copied page to the merged PDF
        copiedPages.forEach(page => mergedPdf.addPage(page));
        
        mergeCount++;
      } catch (pdfError) {
        console.error(`Error processing PDF ${pdfPath}: ${pdfError.message}`);
        // Continue with other PDFs even if one fails
      }
    }
    
    if (mergeCount === 0) {
      throw new Error('Failed to merge any of the provided PDFs');
    }
    
    // Write the merged PDF to disk
    const mergedPdfBytes = await mergedPdf.save();
    await fs.writeFile(outputPath, mergedPdfBytes);
    
    return outputPath;
  } catch (error) {
    throw new Error(`Failed to merge PDFs: ${error.message}`);
  }
}

module.exports = mergePDF;