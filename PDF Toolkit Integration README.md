PDF Toolkit integration

# PDF Toolkit Integration

This document explains how to piece together all the PDF processing scripts into a complete server and client application.

## File Structure

```
pdf-toolkit/
├── client/                # React front-end
│   └── src/
│       └── PDFToolkit.jsx # Main React component
├── server/                # Express server
│   ├── pdfTools/          # PDF processing scripts (adapted versions)
│   │   ├── addPageNumbers.js
│   │   ├── compressPdf.js
│   │   ├── extractPdfImages.js
│   │   ├── imagesToPdf.js
│   │   ├── jpgToPdf.js
│   │   ├── mergePdf.js
│   │   ├── pdfOverlayWatermark.js
│   │   ├── pdfToImages.js
│   │   ├── pdfToWord.js
│   │   ├── protectPdf.js
│   │   ├── removePdf.js
│   │   ├── rotatePdfPages.js
│   │   ├── splitPdf.js
│   │   ├── unlockPdf.js
│   │   ├── webOptimizePdf.js
│   │   └── webpageToPdf.js
│   ├── public/            # Public files
│   │   ├── uploads/       # Temporary uploaded files
│   │   └── downloads/     # Generated PDF files
│   ├── server.js          # Main server entry point
│   └── package.json       # Server dependencies
└── README.md              # Project documentation
```

## Server Setup

### 1. Install Dependencies

```bash
# Create the server directory
mkdir -p pdf-toolkit/server/pdfTools
mkdir -p pdf-toolkit/server/public/uploads
mkdir -p pdf-toolkit/server/public/downloads

# Initialize package.json
cd pdf-toolkit/server
npm init -y

# Install required dependencies
npm install express cors multer pdf-lib uuid fs-extra path pdf-convert-docx
```

### 2. Copy the Adapted PDF Tool Scripts

Copy all the adapted script files into the `server/pdfTools/` directory.

### 3. Create the Server

Create `server.js` in the server directory:

```javascript
const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

// Import PDF processing tools
const addPageNumbers = require('./pdfTools/addPageNumbers');
const compressPdf = require('./pdfTools/compressPdf');
const extractPdfImages = require('./pdfTools/extractPdfImages');
const imagesToPdf = require('./pdfTools/imagesToPdf');
const jpgToPdf = require('./pdfTools/jpgToPdf');
const mergePdf = require('./pdfTools/mergePdf');
const pdfOverlayWatermark = require('./pdfTools/pdfOverlayWatermark');
const pdfToImages = require('./pdfTools/pdfToImages');
const pdfToWord = require('./pdfTools/pdfToWord');
const protectPdf = require('./pdfTools/protectPdf');
const removePdf = require('./pdfTools/removePdf');
const rotatePdfPages = require('./pdfTools/rotatePdfPages');
const splitPdf = require('./pdfTools/splitPdf');
const unlockPdf = require('./pdfTools/unlockPdf');
const webOptimizePdf = require('./pdfTools/webOptimizePdf');
const webpageToPdf = require('./pdfTools/webpageToPdf');

// Create Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Setup middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static download files
app.use('/downloads', express.static(path.join(__dirname, 'public/downloads')));

// Configure file upload
const uploadDir = path.join(__dirname, 'public/uploads');
const downloadDir = path.join(__dirname, 'public/downloads');

// Create directories if they don't exist
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir, { recursive: true });
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter to accept PDFs and images
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'application/pdf', 
    'image/jpeg', 
    'image/png', 
    'image/jpg'
  ];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only PDF, JPG, and PNG files are allowed.'), false);
  }
};

const upload = multer({ 
  storage, 
  fileFilter,
  limits: { fileSize: 100 * 1024 * 1024 } // 100MB limit
});

// Helper function for download URLs
const generateDownloadUrl = (filename) => {
  return `/downloads/${filename}`;
};

// Define API routes for each PDF operation
app.post('/api/pdf/add-page-numbers', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No PDF file uploaded' });
    }

    const inputPath = req.file.path;
    const outputFilename = `page-numbers-${path.basename(req.file.filename)}`;
    const outputPath = path.join(downloadDir, outputFilename);
    
    const position = req.body.position || 'footer-center';
    const startNumber = parseInt(req.body.startNumber || '1', 10);

    await addPageNumbers(inputPath, outputPath, position, startNumber);
    
    res.json({
      success: true,
      message: 'Page numbers added successfully',
      downloadUrl: generateDownloadUrl(outputFilename)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add similar routes for all other PDF operations
// Example for compressPdf:
app.post('/api/pdf/compress-pdf', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No PDF file uploaded' });
    }

    const inputPath = req.file.path;
    const outputFilename = `compressed-${path.basename(req.file.filename)}`;
    const outputPath = path.join(downloadDir, outputFilename);
    
    const quality = req.body.quality || 'ebook';

    await compressPdf(inputPath, outputPath, quality);
    
    res.json({
      success: true,
      message: 'PDF compressed successfully',
      downloadUrl: generateDownloadUrl(outputFilename)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Continue with routes for all other operations...

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## Client Integration

1. Copy your React component `PDFToolkit.jsx` into the client project.

2. Update the API endpoints in the client to match your server routes:

```javascript
// Example API client
const API_BASE_URL = 'http://localhost:5000/api/pdf';

const api = {
  addPageNumbers: async (file, position, startNumber) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('position', position);
    formData.append('startNumber', startNumber);
    
    const response = await fetch(`${API_BASE_URL}/add-page-numbers`, {
      method: 'POST',
      body: formData
    });
    
    return await response.json();
  },
  
  // Add similar functions for other PDF operations
};

export default api;
```

## Running the Application

1. Start the server:
```bash
cd pdf-toolkit/server
node server.js
```

2. Start the client (assuming it's set up with a standard React setup like Create React App):
```bash
cd pdf-toolkit/client
npm start
```

3. Open a browser and navigate to `http://localhost:3000` to use the PDF toolkit.

## External Dependencies

Make sure the following command-line tools are installed on your server:

- **Ghostscript**: For PDF compression
- **qpdf**: For PDF watermarking, unlocking, and optimizing
- **poppler-utils**: For PDF to image conversion and image extraction
- **wkhtmltopdf**: For webpage to PDF conversion

### Installation on Ubuntu/Debian:
```bash
sudo apt update
sudo apt install ghostscript qpdf poppler-utils wkhtmltopdf
```

### Installation on macOS:
```bash
brew install ghostscript qpdf poppler wkhtmltopdf
```

### Installation on Windows:
Download and install:
- [Ghostscript](https://www.ghostscript.com/download/gsdnld.html)
- [QPDF](http://qpdf.sourceforge.net/)
- [Poppler for Windows](http://blog.alivate.com.au/poppler-windows/)
- [wkhtmltopdf](https://wkhtmltopdf.org/downloads.html)

Make sure these tools are in your system PATH.

## Troubleshooting

- **Error: Command not found**: Ensure all external tools are installed and in your PATH.
- **Permission denied**: Make sure the uploads and downloads directories have proper write permissions.
- **File upload fails**: Check that the file size doesn't exceed the 100MB limit set in multer.
- **Processing errors**: Examine the logs for detailed error messages from the PDF processing tools.