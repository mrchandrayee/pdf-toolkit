const fs = require('fs').promises;
const path = require('path');
const { PDFDocument } = require('pdf-lib');

/**
 * Split a PDF into multiple documents based on specified method and value.
 * Methods: 'every' (every X pages) or 'specific' (at specific page numbers).
 */
async function splitPDF(inputPath, outputPath, splitMethod = 'every', splitValue = '1') {
  try {
    // Validate input file exists
    try {
      await fs.access(inputPath);
    } catch (err) {
      throw new Error(`Input PDF file not found: ${inputPath}`);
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
    
    // Load the source PDF
    const pdfBytes = await fs.readFile(inputPath);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const totalPages = pdfDoc.getPageCount();
    
    if (totalPages === 0) {
      throw new Error('The input PDF has no pages');
    }
    
    // Array to store output file paths
    const outputFiles = [];
    
    // Determine the split points based on the method
    let splitPoints = [];
    
    if (splitMethod === 'every') {
      // Split every X pages
      const pagesPerDoc = parseInt(splitValue, 10);
      
      if (isNaN(pagesPerDoc) || pagesPerDoc < 1) {
        throw new Error('Invalid number of pages per document');
      }
      
      // Create array of page indices where splits should occur
      for (let i = 0; i < totalPages; i += pagesPerDoc) {
        splitPoints.push(i);
      }
    } else if (splitMethod === 'specific') {
      // Split at specific page numbers (1-based)
      // Convert to 0-based page indices for splitting
      splitPoints.push(0); // Always start with the first page
      
      const pageNumbers = splitValue.split(',')
        .map(p => parseInt(p.trim(), 10))
        .filter(p => !isNaN(p) && p > 1 && p < totalPages) // Valid pages (exclude first & last)
        .sort((a, b) => a - b); // Sort in ascending order
        
      // Convert 1-based page numbers to 0-based indices
      splitPoints.push(...pageNumbers.map(p => p - 1));
    } else {
      throw new Error('Invalid split method. Use "every" or "specific"');
    }
    
    // Process each split point
    for (let i = 0; i < splitPoints.length; i++) {
      const startPage = splitPoints[i];
      const endPage = (i < splitPoints.length - 1) 
        ? splitPoints[i + 1] - 1 
        : totalPages - 1;
      
      // Create a new PDF document for this section
      const newPdf = await PDFDocument.create();
      
      // Copy pages from the source PDF
      const pagesToCopy = [];
      for (let j = startPage; j <= endPage; j++) {
        pagesToCopy.push(j);
      }
      
      // If no pages to copy for this section, skip it
      if (pagesToCopy.length === 0) {
        continue;
      }
      
      const copiedPages = await newPdf.copyPages(pdfDoc, pagesToCopy);
      copiedPages.forEach(page => newPdf.addPage(page));
      
      // Generate the output filename
      // Add the page range to the filename, before the extension
      const fileExt = path.extname(outputPath);
      const baseName = path.basename(outputPath, fileExt);
      const splitFileName = `${baseName}-${startPage + 1}-${endPage + 1}${fileExt}`;
      const splitFilePath = path.join(outputDir, splitFileName);
      
      // Save the split PDF
      const newPdfBytes = await newPdf.save();
      await fs.writeFile(splitFilePath, newPdfBytes);
      
      outputFiles.push(splitFilePath);
    }
    
    return {
      success: true,
      outputFiles,
      totalSplits: outputFiles.length
    };
  } catch (error) {
    throw new Error(`Failed to split PDF: ${error.message}`);
  }
}

module.exports = splitPDF;