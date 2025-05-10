const { PDFDocument } = require('pdf-lib');
const fs = require('fs').promises;
const path = require('path');

/**
 * Remove specific pages from a PDF.
 */
async function removePDFPages(inputPath, outputPath, pagesToRemove) {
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
    
    const pdfBytes = await fs.readFile(inputPath);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const totalPages = pdfDoc.getPageCount();
    
    if (totalPages === 0) {
      throw new Error('The input PDF has no pages');
    }
    
    // Convert pagesToRemove string to zero-based indices
    // e.g., "2,5-7" -> [1, 4,5,6] (since 1-based page numbers to 0-based indices)
    const indicesToRemove = parsePageRange(pagesToRemove, totalPages);
    
    if (indicesToRemove.length === 0) {
      throw new Error('No valid pages specified for removal');
    }
    
    if (indicesToRemove.length >= totalPages) {
      throw new Error('Cannot remove all pages from the PDF');
    }
    
    // Remove pages in descending order to avoid reindexing issues
    indicesToRemove.sort((a, b) => b - a);
    
    for (const index of indicesToRemove) {
      if (index >= 0 && index < pdfDoc.getPageCount()) {
        pdfDoc.removePage(index);
      }
    }
    
    const newBytes = await pdfDoc.save();
    await fs.writeFile(outputPath, newBytes);
    
    return {
      success: true,
      outputPath,
      removedPages: indicesToRemove.length,
      remainingPages: pdfDoc.getPageCount()
    };
  } catch (error) {
    throw new Error(`Failed to remove PDF pages: ${error.message}`);
  }
}

/**
 * Helper to parse a page range string into an array of zero-based page indices.
 * Supports formats like "2,5-7". Assumes totalPages for bounds checking.
 */
function parsePageRange(rangeStr, totalPages) {
  const removeIndices = new Set();
  
  if (!rangeStr || typeof rangeStr !== 'string') {
    return Array.from(removeIndices);
  }
  
  const parts = rangeStr.split(',');
  
  for (let part of parts) {
    part = part.trim();
    
    if (!part) continue;
    
    if (part.toLowerCase() === 'all') {
      // Add all pages except the first one - we need to keep at least one page
      for (let i = 1; i < totalPages; i++) {
        removeIndices.add(i);
      }
      continue;
    }
    
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-');
      let start = parseInt(startStr, 10);
      let end = parseInt(endStr, 10);
      
      if (isNaN(start) || isNaN(end)) continue;
      
      // If range is reversed, swap values
      if (start > end) [start, end] = [end, start]; 
      
      for (let p = start; p <= end; p++) {
        // Convert from 1-based page numbers to 0-based indices
        if (p >= 1 && p <= totalPages) {
          removeIndices.add(p - 1); // convert to 0-based
        }
      }
    } else {
      const p = parseInt(part, 10);
      if (!isNaN(p) && p >= 1 && p <= totalPages) {
        removeIndices.add(p - 1);
      }
    }
  }
  
  return Array.from(removeIndices);
}

module.exports = removePDFPages;