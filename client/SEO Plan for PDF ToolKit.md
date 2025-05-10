# SEO Plan for PDF Toolkit Integration

## Overview

This document outlines the SEO strategy for integrating the PDF toolkit on BlueNotary.us. Each PDF tool will have its own dedicated URL to maximize search visibility and provide clear entry points for users seeking specific PDF functionality.

## URL Structure

Each PDF tool will have a dedicated URL following this pattern:
```
https://bluenotary.us/[tool-name]
```

For example:
- https://bluenotary.us/compress-pdf
- https://bluenotary.us/add-page-numbers
- https://bluenotary.us/merge-pdf

## Complete URL List

1. https://bluenotary.us/add-page-numbers
2. https://bluenotary.us/compress-pdf
3. https://bluenotary.us/extract-pdf-images
4. https://bluenotary.us/images-to-pdf
5. https://bluenotary.us/jpg-to-pdf
6. https://bluenotary.us/merge-pdf
7. https://bluenotary.us/pdf-overlay-watermark
8. https://bluenotary.us/pdf-to-images
9. https://bluenotary.us/pdf-to-word
10. https://bluenotary.us/protect-pdf
11. https://bluenotary.us/remove-pdf
12. https://bluenotary.us/rotate-pdf-pages
13. https://bluenotary.us/split-pdf
14. https://bluenotary.us/unlock-pdf
15. https://bluenotary.us/web-optimize-pdf
16. https://bluenotary.us/webpage-to-pdf

## Implementation Requirements

### Technical Implementation

1. **URL Routing**:
   - Configure server routes to direct each URL to the main PDF toolkit application
   - Pass a query parameter or route parameter indicating which tool to pre-select
   - Example: `bluenotary.us/compress-pdf` should load the main app with "Compress PDF" pre-selected

2. **React Component Integration**:
   - Modify the PDF Toolkit React component to accept a `selectedTool` prop
   - In the component's `useEffect`, check for this prop and auto-select the appropriate tool:

```javascript
// Example implementation
useEffect(() => {
  if (props.selectedTool) {
    const tool = pdfTools.find(t => t.urlSlug === props.selectedTool);
    if (tool) {
      setSelectedTool(tool);
    }
  }
}, [props.selectedTool]);
```

3. **Server-side Routing Example** (Node.js/Express):

```javascript
// Add these routes before the catch-all route
app.get('/compress-pdf', (req, res) => {
  res.render('pdf-toolkit', { selectedTool: 'compress-pdf' });
});

app.get('/add-page-numbers', (req, res) => {
  res.render('pdf-toolkit', { selectedTool: 'add-page-numbers' });
});

// Generate routes for all tools
const pdfTools = [
  'add-page-numbers', 'compress-pdf', 'extract-pdf-images',
  'images-to-pdf', 'jpg-to-pdf', 'merge-pdf',
  'pdf-overlay-watermark', 'pdf-to-images', 'pdf-to-word',
  'protect-pdf', 'remove-pdf', 'rotate-pdf-pages',
  'split-pdf', 'unlock-pdf', 'web-optimize-pdf',
  'webpage-to-pdf'
];

pdfTools.forEach(tool => {
  app.get(`/${tool}`, (req, res) => {
    res.render('pdf-toolkit', { selectedTool: tool });
  });
});
```

### SEO Optimization

For each tool-specific page:

1. **Custom Page Titles**:
   - Example: "Compress PDF - Free PDF Size Reducer | BlueNotary"
   - Example: "Add Page Numbers to PDF Free | BlueNotary"

2. **Meta Descriptions**:
   - Unique, descriptive meta descriptions for each tool page
   - Include relevant keywords and call-to-action

3. **Page-Specific Content**:
   - Add a small section of unique content for each tool explaining its benefits
   - Include H1 headers specific to each tool

4. **Structured Data**:
   - Implement Schema.org markup for each tool as SoftwareApplication
   - Include ratings and application category

## URL to Tool Mapping

Map each URL to the corresponding tool ID in your React component:

```javascript
const urlToToolMap = {
  'add-page-numbers': 1,
  'compress-pdf': 2,
  'extract-pdf-images': 3,
  'images-to-pdf': 4,
  'jpg-to-pdf': 5,
  'merge-pdf': 6,
  'pdf-overlay-watermark': 7,
  'pdf-to-images': 8,
  'pdf-to-word': 9,
  'protect-pdf': 10,
  'remove-pdf': 11,
  'rotate-pdf-pages': 12,
  'split-pdf': 13,
  'unlock-pdf': 14,
  'web-optimize-pdf': 15,
  'webpage-to-pdf': 16
};

// Get tool ID from URL path
const getToolIdFromPath = () => {
  const path = window.location.pathname.split('/').pop();
  return urlToToolMap[path] || null;
};
```

## Implementation Timeline

1. **Phase 1: URL Structure, Routing, and Basic SEO** (Week 1)
   - Set up server-side routes
   - Configure URL parameters
   - Implement basic pre-selection functionality
   - Create custom titles and meta descriptions for each tool page

2. **Phase 2: Advanced SEO and Structured Data** (Week 2)
   - Implement structured data
   - Create tool-specific content
   - Add performance optimizations