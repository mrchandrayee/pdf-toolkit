/**
 * Tool Guidance Configuration
 * 
 * This file contains standardized guidance information for all PDF tools,
 * ensuring consistent and comprehensive user instructions across the application.
 */

// Object containing file type support information for various tools
export const supportedFileTypes = {
  pdf: {
    extensions: ['.pdf'],
    mimeTypes: ['application/pdf'],
    description: 'PDF documents'
  },
  images: {
    extensions: ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.tiff'],
    mimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/bmp', 'image/webp', 'image/tiff'],
    description: 'Image files (JPG, PNG, GIF, BMP, WebP, TIFF)'
  },
  jpgOnly: {
    extensions: ['.jpg', '.jpeg'],
    mimeTypes: ['image/jpeg'],
    description: 'JPG images'
  },
  wordOutput: {
    extensions: ['.docx'],
    mimeTypes: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    description: 'Microsoft Word documents'
  }
};

// Tool-specific guidance information
export const toolGuidance = {
  'add-page-numbers': {
    inputRequirements: 'Single PDF file',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB',
    processingTime: 'Typically less than 30 seconds',
    instructions: [
      "Upload your PDF file using the upload area",
      "Select position for page numbers (header/footer, left/center/right)",
      "Enter starting page number (default is 1)",
      "Click \"Process File\" to add page numbers",
      "Download your new PDF with page numbers added"
    ],
    limitations: [
      "Some secured PDFs may not allow modifications",
      "Very complex layouts might affect page number positioning"
    ],
    tips: "Page numbers make documents more professional and easier to navigate, especially for printed materials."
  },
  'compress-pdf': {
    inputRequirements: 'Single PDF file',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB',
    processingTime: 'Varies based on file size and compression level',
    instructions: [
      "Upload your PDF file",
      "Choose compression quality (lower quality = smaller file size)",
      "Click \"Process File\" to compress",
      "Download your compressed PDF"
    ],
    limitations: [
      "Already optimized PDFs may not compress much further",
      "Very high compression can reduce image quality"
    ],
    tips: "Use 'ebook' quality for a good balance between size and quality. For emails and web sharing, 'screen' quality is often sufficient."
  },
  'extract-pdf-images': {
    inputRequirements: 'Single PDF file containing images',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.images,
    maxFileSize: '100MB',
    processingTime: 'Depends on number of images in the PDF',
    instructions: [
      "Upload your PDF file containing images",
      "Click \"Process File\" to extract images",
      "Download a ZIP archive containing all extracted images"
    ],
    limitations: [
      "Vector graphics may not extract properly",
      "Some embedded images might have lower resolution than expected"
    ],
    tips: "This tool is great for extracting photos, diagrams, and other graphics embedded in PDF documents."
  },
  'images-to-pdf': {
    inputRequirements: 'One or more image files',
    supportedInputs: supportedFileTypes.images,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB total',
    processingTime: 'Depends on number and size of images',
    instructions: [
      "Upload one or multiple image files",
      "Configure page settings (size, orientation, margins)",
      "Choose whether each image should be on its own page",
      "Click \"Process Files\" to convert images to PDF",
      "Download your new PDF document"
    ],
    limitations: [
      "Very large images may be resized to fit PDF page",
      "Maximum 50 images per conversion"
    ],
    tips: "For best results, use high-resolution images with similar dimensions."
  },
  'jpg-to-pdf': {
    inputRequirements: 'One or more JPG images',
    supportedInputs: supportedFileTypes.jpgOnly,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB total',
    processingTime: '1-2 minutes depending on number of images',
    instructions: [
      "Upload one or multiple JPG images",
      "Arrange the order of images if needed",
      "Choose page size and orientation",
      "Click \"Process Files\" to create PDF",
      "Download your new PDF document"
    ],
    limitations: [
      "Only supports JPG/JPEG format",
      "Maximum 50 images per conversion"
    ],
    tips: "This tool is optimized specifically for JPG images for faster processing and better quality."
  },
  'merge-pdf': {
    inputRequirements: 'Multiple PDF files (at least 2)',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB total',
    processingTime: 'Varies based on number and size of files',
    instructions: [
      "Upload multiple PDF files (at least two)",
      "Arrange them in the desired order by dragging and dropping",
      "Click \"Merge Files\" to combine PDFs",
      "Download your merged PDF document"
    ],
    limitations: [
      "Some secured PDFs may not merge properly",
      "Maximum 10 files per merge operation"
    ],
    tips: "For large files, you may want to compress PDFs before or after merging."
  },
  'pdf-overlay-watermark': {
    inputRequirements: 'One PDF file and a watermark image/PDF',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB',
    processingTime: 'Usually under a minute',
    instructions: [
      "Upload your main PDF document",
      "Upload a watermark image (PNG or JPG recommended) or another PDF",
      "Configure watermark position and transparency",
      "Choose between overlay (on top) or underlay (behind content)",
      "Click \"Process File\" to add watermark",
      "Download your watermarked PDF"
    ],
    limitations: [
      "Watermark placement may vary with complex PDF layouts",
      "Some secured PDFs may not allow watermarking"
    ],
    tips: "For text watermarks, create an image with transparent background for best results."
  },
  'pdf-to-images': {
    inputRequirements: 'Single PDF file',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.images,
    maxFileSize: '100MB',
    processingTime: 'Depends on PDF size and number of pages',
    instructions: [
      "Upload your PDF file",
      "Select desired image format (PNG, JPG, etc.)",
      "Choose DPI resolution (higher = better quality but larger files)",
      "Click \"Process File\" to convert",
      "Download a ZIP archive containing each page as an image"
    ],
    limitations: [
      "Very large PDFs may take longer to process",
      "Maximum 100 pages per conversion"
    ],
    tips: "Use higher DPI settings (300+) for printing and lower (96-150) for web use or presentations."
  },
  'pdf-to-word': {
    inputRequirements: 'Single PDF file',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.wordOutput,
    maxFileSize: '100MB',
    processingTime: '1-3 minutes depending on content complexity',
    instructions: [
      "Upload your PDF file",
      "Select format preservation options",
      "Choose whether to include images",
      "Click \"Convert to Word\" to process",
      "Download your converted Word document"
    ],
    limitations: [
      "Complex layouts may not convert perfectly",
      "Scanned PDFs without OCR will not convert properly",
      "Some fonts may be substituted"
    ],
    tips: "Best results are achieved with PDFs that were originally created from text documents rather than scans."
  },
  'protect-pdf': {
    inputRequirements: 'Single PDF file',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB',
    processingTime: 'Typically less than 30 seconds',
    instructions: [
      "Upload your PDF file",
      "Enter a strong user password (required to open the document)",
      "Optionally add a separate owner password for advanced permissions",
      "Click \"Protect PDF\" to encrypt",
      "Download your password-protected PDF"
    ],
    limitations: [
      "Forgotten passwords cannot be recovered",
      "Some features may not be available in older PDF readers"
    ],
    tips: "Use a strong password with a mix of letters, numbers, and special characters. Store your password in a secure location."
  },
  'remove-pdf': {
    inputRequirements: 'Single PDF file',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB',
    processingTime: 'Usually under a minute',
    instructions: [
      "Upload your PDF file",
      "Specify the pages you want to remove using page numbers or ranges",
      "Use format like '1,3-5,7' to remove pages 1, 3, 4, 5, and 7",
      "Click \"Process File\" to remove pages",
      "Download your edited PDF"
    ],
    limitations: [
      "Some secured PDFs may not allow page removal",
      "Page numbering starts at 1 (not 0)"
    ],
    tips: "Preview your PDF first to confirm page numbers before removing them."
  },
  'rotate-pdf-pages': {
    inputRequirements: 'Single PDF file',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB',
    processingTime: 'Typically less than 30 seconds',
    instructions: [
      "Upload your PDF file",
      "Enter page numbers to rotate (e.g., '1-5' for first 5 pages, 'all' for entire document)",
      "Select rotation angle (90°, 180°, or 270°)",
      "Click \"Process File\" to rotate pages",
      "Download your rotated PDF"
    ],
    limitations: [
      "Some secured PDFs may not allow page rotation"
    ],
    tips: "Use 90° for landscape to portrait conversion (or vice versa), and 180° for upside-down pages."
  },
  'split-pdf': {
    inputRequirements: 'Single PDF file',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB',
    processingTime: 'Depends on file size and splitting method',
    instructions: [
      "Upload your PDF file",
      "Choose splitting method (by page ranges, into equal parts, etc.)",
      "Enter splitting parameters based on your selection",
      "Click \"Process File\" to split document",
      "Download a ZIP archive with split PDF files"
    ],
    limitations: [
      "Some secured PDFs may not allow splitting",
      "Maximum 100 output files per split operation"
    ],
    tips: "For extracting a single page, use the page range option with the same start and end number."
  },
  'unlock-pdf': {
    inputRequirements: 'Password-protected PDF file and its password',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB',
    processingTime: 'Usually under a minute',
    instructions: [
      "Upload your password-protected PDF file",
      "Enter the correct password for the document",
      "Click \"Unlock PDF\" to remove protection",
      "Download your unlocked PDF"
    ],
    limitations: [
      "Requires correct password - cannot bypass unknown passwords",
      "Some advanced security features may not be removable"
    ],
    tips: "This tool is useful when you have the password but need a version without password protection for easier sharing."
  },
  'web-optimize-pdf': {
    inputRequirements: 'Single PDF file',
    supportedInputs: supportedFileTypes.pdf,
    outputFormat: supportedFileTypes.pdf,
    maxFileSize: '100MB',
    processingTime: 'Varies based on file size and content',
    instructions: [
      "Upload your PDF file",
      "Click \"Optimize PDF\" to process",
      "Download your web-optimized PDF"
    ],
    limitations: [
      "Already optimized PDFs may see minimal improvement",
      "Some complex features might be simplified"
    ],
    tips: "Web-optimized PDFs load faster in browsers and are better for online sharing and embedding."
  },
  'webpage-to-pdf': {
    inputRequirements: 'URL of accessible webpage',
    supportedInputs: { description: "Website URL (must be publicly accessible)" },
    outputFormat: supportedFileTypes.pdf,
    processingTime: '30 seconds to 2 minutes, depending on webpage complexity',
    instructions: [
      "Enter the complete URL of the webpage (including https://)",
      "Select desired page size (A4, Letter, etc.)",
      "Choose orientation (Portrait or Landscape)",
      "Click \"Convert to PDF\" to process",
      "Download your PDF once conversion is complete"
    ],
    limitations: [
      "Some websites block conversion or have restricted content",
      "Dynamic content and JavaScript interactions might not be captured completely",
      "Password-protected websites cannot be converted"
    ],
    tips: "For best results, ensure the URL is correct and the website is publicly accessible."
  }
};

/**
 * Get guidance information for a specific tool
 * 
 * @param {string} toolSlug - The URL slug of the tool
 * @returns {Object} Guidance object for the specified tool
 */
export const getToolGuidance = (toolSlug) => {
  return toolGuidance[toolSlug] || {
    instructions: [
      "Upload your file(s)",
      "Configure any tool-specific options",
      "Click \"Process File\" to start",
      "Download your processed file when ready"
    ],
    limitations: ["Some file types may not be supported"],
    tips: "For best results, use high-quality input files."
  };
};