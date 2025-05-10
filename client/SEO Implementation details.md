# Phase 1 Implementation Details

## Custom Page Titles and Meta Descriptions

Below are the custom page titles and meta descriptions for each tool URL. These should be implemented alongside the URL routing setup in Phase 1.

### 1. Add Page Numbers to PDF

**URL:** https://bluenotary.us/add-page-numbers
**Page Title:** Add Page Numbers to PDF - Free Tool | BlueNotary
**Meta Description:** Add custom page numbers to your PDF documents for free. No registration required, instant processing with BlueNotary's PDF numbering tool.

### 2. Compress PDF

**URL:** https://bluenotary.us/compress-pdf
**Page Title:** Compress PDF - Free PDF Size Reducer | BlueNotary
**Meta Description:** Reduce PDF file size for free without sacrificing quality. Compress PDFs for easier sharing and storage with BlueNotary's fast, secure tool.

### 3. Extract PDF Images

**URL:** https://bluenotary.us/extract-pdf-images
**Page Title:** Extract Images from PDF - Free Tool | BlueNotary
**Meta Description:** Extract all images from PDF documents for free. Save embedded pictures from any PDF file with BlueNotary's simple extraction tool.

### 4. Images to PDF

**URL:** https://bluenotary.us/images-to-pdf
**Page Title:** Convert Images to PDF - Free Converter | BlueNotary
**Meta Description:** Turn multiple images into a single PDF document for free. Convert JPG, PNG and other formats to PDF instantly with BlueNotary.

### 5. JPG to PDF

**URL:** https://bluenotary.us/jpg-to-pdf
**Page Title:** JPG to PDF - Free Image Converter | BlueNotary
**Meta Description:** Convert JPG images to PDF format for free. Create professional PDF documents from your photos instantly with BlueNotary.

### 6. Merge PDF

**URL:** https://bluenotary.us/merge-pdf
**Page Title:** Merge PDF Files - Free PDF Combiner | BlueNotary
**Meta Description:** Combine multiple PDF files into one document for free. Merge PDFs in seconds with no file size limits using BlueNotary's tool.

### 7. PDF Overlay Watermark

**URL:** https://bluenotary.us/pdf-overlay-watermark
**Page Title:** Add Watermark to PDF - Free Tool | BlueNotary
**Meta Description:** Add text or image watermarks to your PDF documents for free. Protect your PDF content with custom watermarks using BlueNotary.

### 8. PDF to Images

**URL:** https://bluenotary.us/pdf-to-images
**Page Title:** Convert PDF to Images - Free Tool | BlueNotary
**Meta Description:** Transform PDF pages into high-quality images for free. Convert PDF to JPG, PNG and other formats with BlueNotary's easy converter.

### 9. PDF to Word

**URL:** https://bluenotary.us/pdf-to-word
**Page Title:** Convert PDF to Word - Free Tool | BlueNotary
**Meta Description:** Transform PDF documents into editable Word files for free. Convert PDFs to DOCX format with BlueNotary's accurate conversion tool.

### 10. Protect PDF

**URL:** https://bluenotary.us/protect-pdf
**Page Title:** Password Protect PDF - Free Security Tool | BlueNotary
**Meta Description:** Add password protection to your PDF files for free. Secure sensitive documents with encryption using BlueNotary's protection tool.

### 11. Remove PDF Pages

**URL:** https://bluenotary.us/remove-pdf
**Page Title:** Remove Pages from PDF - Free Editor | BlueNotary
**Meta Description:** Delete unwanted pages from PDF documents for free. Easily remove specific pages without installing software using BlueNotary.

### 12. Rotate PDF Pages

**URL:** https://bluenotary.us/rotate-pdf-pages
**Page Title:** Rotate PDF Pages - Free Tool | BlueNotary
**Meta Description:** Fix page orientation in PDF documents for free. Rotate specific pages or entire documents with BlueNotary's simple rotation tool.

### 13. Split PDF

**URL:** https://bluenotary.us/split-pdf
**Page Title:** Split PDF - Free PDF Divider | BlueNotary
**Meta Description:** Divide PDF documents into separate files for free. Split large PDFs by page ranges or extract individual pages with BlueNotary.

### 14. Unlock PDF

**URL:** https://bluenotary.us/unlock-pdf
**Page Title:** Unlock PDF - Free Password Removal | BlueNotary
**Meta Description:** Remove password protection from PDF files for free. Unlock secured PDF documents instantly with BlueNotary's decryption tool.

### 15. Web Optimize PDF

**URL:** https://bluenotary.us/web-optimize-pdf
**Page Title:** Optimize PDF for Web - Free Tool | BlueNotary
**Meta Description:** Prepare PDF files for faster web loading for free. Optimize PDFs for online sharing and viewing with BlueNotary's streamlining tool.

### 16. Webpage to PDF

**URL:** https://bluenotary.us/webpage-to-pdf
**Page Title:** Convert Webpage to PDF - Free Tool | BlueNotary
**Meta Description:** Save any webpage as a PDF document for free. Convert websites to PDF format for offline viewing with BlueNotary's capture tool.

## Implementation Code for Phase 1

Here's how to implement these titles and descriptions in your code:

### Option 1: JavaScript Object for Client-Side

```javascript
// seoMetadata.js - Can be imported where needed
const seoMetadata = {
  'add-page-numbers': {
    title: 'Add Page Numbers to PDF - Free Tool | BlueNotary',
    description: 'Add custom page numbers to your PDF documents for free. No registration required, instant processing with BlueNotary\'s PDF numbering tool.'
  },
  'compress-pdf': {
    title: 'Compress PDF - Free PDF Size Reducer | BlueNotary',
    description: 'Reduce PDF file size for free without sacrificing quality. Compress PDFs for easier sharing and storage with BlueNotary\'s fast, secure tool.'
  },
  'extract-pdf-images': {
    title: 'Extract Images from PDF - Free Tool | BlueNotary',
    description: 'Extract all images from PDF documents for free. Save embedded pictures from any PDF file with BlueNotary\'s simple extraction tool.'
  },
  'images-to-pdf': {
    title: 'Convert Images to PDF - Free Converter | BlueNotary',
    description: 'Turn multiple images into a single PDF document for free. Convert JPG, PNG and other formats to PDF instantly with BlueNotary.'
  },
  'jpg-to-pdf': {
    title: 'JPG to PDF - Free Image Converter | BlueNotary',
    description: 'Convert JPG images to PDF format for free. Create professional PDF documents from your photos instantly with BlueNotary.'
  },
  'merge-pdf': {
    title: 'Merge PDF Files - Free PDF Combiner | BlueNotary',
    description: 'Combine multiple PDF files into one document for free. Merge PDFs in seconds with no file size limits using BlueNotary\'s tool.'
  },
  'pdf-overlay-watermark': {
    title: 'Add Watermark to PDF - Free Tool | BlueNotary',
    description: 'Add text or image watermarks to your PDF documents for free. Protect your PDF content with custom watermarks using BlueNotary.'
  },
  'pdf-to-images': {
    title: 'Convert PDF to Images - Free Tool | BlueNotary',
    description: 'Transform PDF pages into high-quality images for free. Convert PDF to JPG, PNG and other formats with BlueNotary\'s easy converter.'
  },
  'pdf-to-word': {
    title: 'Convert PDF to Word - Free Tool | BlueNotary',
    description: 'Transform PDF documents into editable Word files for free. Convert PDFs to DOCX format with BlueNotary\'s accurate conversion tool.'
  },
  'protect-pdf': {
    title: 'Password Protect PDF - Free Security Tool | BlueNotary',
    description: 'Add password protection to your PDF files for free. Secure sensitive documents with encryption using BlueNotary\'s protection tool.'
  },
  'remove-pdf': {
    title: 'Remove Pages from PDF - Free Editor | BlueNotary',
    description: 'Delete unwanted pages from PDF documents for free. Easily remove specific pages without installing software using BlueNotary.'
  },
  'rotate-pdf-pages': {
    title: 'Rotate PDF Pages - Free Tool | BlueNotary',
    description: 'Fix page orientation in PDF documents for free. Rotate specific pages or entire documents with BlueNotary\'s simple rotation tool.'
  },
  'split-pdf': {
    title: 'Split PDF - Free PDF Divider | BlueNotary',
    description: 'Divide PDF documents into separate files for free. Split large PDFs by page ranges or extract individual pages with BlueNotary.'
  },
  'unlock-pdf': {
    title: 'Unlock PDF - Free Password Removal | BlueNotary',
    description: 'Remove password protection from PDF files for free. Unlock secured PDF documents instantly with BlueNotary\'s decryption tool.'
  },
  'web-optimize-pdf': {
    title: 'Optimize PDF for Web - Free Tool | BlueNotary',
    description: 'Prepare PDF files for faster web loading for free. Optimize PDFs for online sharing and viewing with BlueNotary\'s streamlining tool.'
  },
  'webpage-to-pdf': {
    title: 'Convert Webpage to PDF - Free Tool | BlueNotary',
    description: 'Save any webpage as a PDF document for free. Convert websites to PDF format for offline viewing with BlueNotary\'s capture tool.'
  }
};

export default seoMetadata;
```

### Option 2: React Component with React Helmet

```jsx
// ToolSEO.jsx
import React from 'react';
import { Helmet } from 'react-helmet';
import seoMetadata from './seoMetadata';

const ToolSEO = ({ toolSlug }) => {
  const metadata = seoMetadata[toolSlug] || {
    title: 'Free PDF Tools - Edit & Convert PDFs | BlueNotary',
    description: 'Free PDF tools to modify, convert, and optimize your PDF documents. No installation, no registration required.',
  };

  return (
    <Helmet>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <link rel="canonical" href={`https://bluenotary.us/${toolSlug || ''}`} />
    </Helmet>
  );
};

export default ToolSEO;

// Usage in PDFToolkit component:
import ToolSEO from './ToolSEO';

const PDFToolkit = () => {
  // ... your existing code
  
  return (
    <>
      <ToolSEO toolSlug={selectedTool?.urlSlug} />
      {/* Rest of your component */}
    </>
  );
};
```

### Option 3: Server-Side Implementation (Express)

```javascript
// routes.js
const seoMetadata = require('./seoMetadata'); // Import the same object from above

// Define route handler that sets meta tags
app.get('/:toolSlug', (req, res) => {
  const { toolSlug } = req.params;
  const metadata = seoMetadata[toolSlug] || {
    title: 'Free PDF Tools - Edit & Convert PDFs | BlueNotary',
    description: 'Free PDF tools to modify, convert, and optimize your PDF documents. No installation, no registration required.',
  };
  
  // If using a templating engine like EJS
  res.render('index', { 
    metadata,
    selectedTool: toolSlug
  });
  
  // If using static HTML + client-side React:
  // You'd need to use a different approach like prerendering or a headless CMS
});
```

## Next Steps

1. Choose the implementation approach that best fits your tech stack
2. Implement URL routing for all tool URLs
3. Integrate the meta title and description handling
4. Test each URL to ensure it properly:
   - Loads the correct tool
   - Shows the appropriate title and meta description
   - Works with browser history/navigation