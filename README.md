# PDF Toolkit

A comprehensive toolkit for manipulating and converting PDFs, built with Node.js and React.

## Features

The PDF Toolkit includes 16 PDF tools:

- **Add page numbers** - Add customizable page numbers to PDF documents
- **Compress PDF** - Reduce PDF file size while maintaining quality
- **Extract PDF images** - Extract embedded images from PDF files
- **Images to PDF** - Convert multiple images to a PDF document
- **JPG to PDF** - Convert JPG images to a PDF document
- **Merge PDF** - Combine multiple PDF files into one document
- **PDF Overlay watermark** - Add text or image watermarks to PDF documents
- **PDF to images** - Convert PDF pages to image files
- **PDF to Word** - Convert PDF documents to Microsoft Word format
- **Protect PDF** - Add password protection to PDF files
- **Remove PDF pages** - Delete specific pages from PDF documents
- **Rotate PDF pages** - Rotate specific pages in PDF documents
- **Split PDF** - Split PDF documents into multiple files
- **Unlock PDF** - Remove password protection from PDF files
- **Web optimize PDF** - Optimize PDF files for web viewing
- **Webpage to PDF** - Convert webpages to PDF documents

## Tech Stack

- **Frontend**: React with Tailwind CSS
- **Backend**: Node.js with Express
- **PDF Processing**: pdf-lib, Ghostscript, qpdf, poppler-utils, wkhtmltopdf

## Prerequisites

Before running this application, you need to install the following dependencies:

### System Requirements
- Node.js 14+
- npm or yarn

### External Dependencies
Some PDF operations require external command-line tools:

- **Ghostscript** (for PDF compression)
- **qpdf** (for PDF watermarking, unlocking, and optimizing)
- **poppler-utils** (for PDF to image conversion and image extraction)
- **wkhtmltopdf** (for webpage to PDF conversion)

#### Installing External Dependencies

**On Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install ghostscript qpdf poppler-utils wkhtmltopdf
```

**On macOS (using Homebrew):**
```bash
brew install ghostscript qpdf poppler wkhtmltopdf
```

**On Windows:**
Download and install:
- [Ghostscript](https://www.ghostscript.com/releases/gsdnld.html)
- [QPDF](http://qpdf.sourceforge.net/)
- [Poppler for Windows](http://blog.alivate.com.au/poppler-windows/)
- [wkhtmltopdf](https://wkhtmltopdf.org/downloads.html)

Make sure to add these tools to your system PATH.

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/pdf-toolkit.git
cd pdf-toolkit
```

2. Install server dependencies:
```bash
cd server
npm install
```

3. Install client dependencies:
```bash
cd ../client
npm install
```

## Running the Application

1. Start the server:
```bash
cd server
npm start
```

2. In a separate terminal, start the client:
```bash
cd client
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

## API Documentation

All API endpoints follow the pattern: `http://localhost:5000/api/pdf/{operation}`

### Available Endpoints:

- `/api/pdf/add-page-numbers` - Add page numbers to a PDF
- `/api/pdf/compress-pdf` - Compress a PDF
- `/api/pdf/extract-pdf-images` - Extract images from a PDF
- `/api/pdf/images-to-pdf` - Convert images to a PDF
- `/api/pdf/jpg-to-pdf` - Convert JPG files to a PDF
- `/api/pdf/merge-pdf` - Merge multiple PDFs
- `/api/pdf/pdf-overlay-watermark` - Add a watermark to a PDF
- `/api/pdf/pdf-to-images` - Convert PDF to images
- `/api/pdf/pdf-to-word` - Convert PDF to Word document
- `/api/pdf/protect-pdf` - Password protect a PDF
- `/api/pdf/remove-pdf` - Remove pages from a PDF
- `/api/pdf/rotate-pdf-pages` - Rotate pages in a PDF
- `/api/pdf/split-pdf` - Split a PDF into multiple documents
- `/api/pdf/unlock-pdf` - Remove password protection from a PDF
- `/api/pdf/web-optimize-pdf` - Optimize a PDF for web viewing
- `/api/pdf/webpage-to-pdf` - Convert a webpage to PDF

## Project Structure

```
pdf-toolkit/
├── desktop-tutorial/                                      # Tutorial materials directory
├── pdf-toolkit/                                           # Main project directory
│   ├── client/                                            # React frontend
│   │   ├── src/                                           # Frontend source code
│   │   │   ├── App.jsx                                    # Main application component
│   │   │   ├── index.jsx                                  # Entry point for React
│   │   │   └── PDFToolkit.jsx                             # PDF toolkit component
│   │   ├── PDF Toolkit Installation README.md             # Installation guide
│   │   ├── README.md                                      # Frontend documentation
│   │   ├── SEO Implementation details.md                  # SEO documentation
│   │   └── SEO Plan for PDF ToolKit.md                    # SEO strategy document
│   └── server/                                            # Express backend
│       ├── pdfTools/                                      # PDF processing scripts
│       │   ├── addPageNumbers.js
│       │   ├── compressPdf.js
│       │   └── ... (other tool scripts)
│       ├── public/                                        # Public files
│       │   ├── uploads/                                   # Temporary uploaded files
│       │   └── downloads/                                 # Generated PDF files
│       ├── server.js                                      # Main server entry point
│       └── package.json                                   # Server dependencies
└── pdf-toolkit.zip                                        # Compressed project archive
```

## License

This project is proprietary software. All rights reserved. Use, modification, or distribution without explicit permission is prohibited. info@bluenotary.us

## Acknowledgements

- [pdf-lib](https://github.com/Hopding/pdf-lib) - PDF manipulation library
- [Express](https://expressjs.com/) - Web framework
- [React](https://reactjs.org/) - Frontend library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework