import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { FileText, Search, Moon, Download, Check, AlertCircle } from 'lucide-react';
import { Helmet } from 'react-helmet';
import api from '../api/pdfAPI';

// SEO metadata for each tool
const seoMetadata = {
  'add-page-numbers': {
    title: 'Add Page Numbers to PDF - Free Tool | BlueNotary',
    description: 'Add custom page numbers to your PDF documents for free. No registration required, instant processing with BlueNotary\'s PDF numbering tool.'
  },
  'compress-pdf': {
    title: 'Compress PDF - Free PDF Size Reducer | BlueNotary',
    description: 'Reduce PDF file size for free without sacrificing quality. Compress PDFs for easier sharing and storage with BlueNotary\'s fast, secure tool.'
  },
  // ... other SEO metadata entries
};

const PDFToolkit = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedTool, setSelectedTool] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [watermarkFile, setWatermarkFile] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [formData, setFormData] = useState({});
  const location = useLocation();
  
  // URL path to tool mapping
  const pathToToolMap = useMemo(() => ({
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
  }), []);
  
  // List of PDF tools
  const pdfTools = useMemo(() => [
    { id: 1, name: 'Add page numbers', urlSlug: 'add-page-numbers', icon: 'FileText' },
    { id: 2, name: 'Compress PDF', urlSlug: 'compress-pdf', icon: 'FileText', popular: true },
    { id: 3, name: 'Extract PDF images', urlSlug: 'extract-pdf-images', icon: 'FileText' },
    { id: 4, name: 'Images to PDF', urlSlug: 'images-to-pdf', icon: 'FileText' },
    { id: 5, name: 'JPG to PDF', urlSlug: 'jpg-to-pdf', icon: 'FileText' },
    { id: 6, name: 'Merge PDF', urlSlug: 'merge-pdf', icon: 'FileText', popular: true },
    { id: 7, name: 'PDF Overlay watermark', urlSlug: 'pdf-overlay-watermark', icon: 'FileText' },
    { id: 8, name: 'PDF to images', urlSlug: 'pdf-to-images', icon: 'FileText' },
    { id: 9, name: 'PDF to Word', urlSlug: 'pdf-to-word', icon: 'FileText', popular: true },
    { id: 10, name: 'Protect PDF', urlSlug: 'protect-pdf', icon: 'FileText' },
    { id: 11, name: 'Remove PDF', urlSlug: 'remove-pdf', icon: 'FileText' },
    { id: 12, name: 'Rotate PDF pages', urlSlug: 'rotate-pdf-pages', icon: 'FileText' },
    { id: 13, name: 'Split PDF', urlSlug: 'split-pdf', icon: 'FileText' },
    { id: 14, name: 'Unlock PDF', urlSlug: 'unlock-pdf', icon: 'FileText' },
    { id: 15, name: 'Web optimize PDF', urlSlug: 'web-optimize-pdf', icon: 'FileText' },
    { id: 16, name: 'Webpage to PDF', urlSlug: 'webpage-to-pdf', icon: 'FileText' }
  ], []);
  
  // Set selected tool based on URL path
  useEffect(() => {
    const path = location.pathname.split('/').pop();
    const toolId = pathToToolMap[path];
    
    if (toolId) {
      const tool = pdfTools.find(t => t.id === toolId);
      if (tool) {
        setSelectedTool(tool);
      }
    }
  }, [location.pathname, pathToToolMap, pdfTools]);
  
  // Reset state when changing tools
  useEffect(() => {
    setSelectedFiles([]);
    setWatermarkFile(null);
    setFormData({});
    setResult(null);
    setError(null);
  }, [selectedTool]);
  
  // Filter tools based on search query
  const filteredTools = pdfTools.filter(tool => 
    tool.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Get popular tools - we'll keep this for possible future use
  const popularTools = pdfTools.filter(tool => tool.popular);
  
  // Toggle dark/light mode
  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  // Handle tool selection
  const handleToolSelect = (tool) => {
    setSelectedTool(tool);
    // Update the URL when tool is selected
    if (window.history && tool.urlSlug) {
      window.history.pushState({}, '', `/${tool.urlSlug}`);
    }
  };

  // Handle file selection
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  // Handle watermark file selection
  const handleWatermarkFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setWatermarkFile(e.target.files[0]);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setSelectedFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleProcessFile = async () => {
    if ((!selectedFiles.length || !selectedTool) && selectedTool.urlSlug !== 'webpage-to-pdf') return;

    setIsProcessing(true);
    setError(null);

    try {
      let processedData = {};

      // Process file based on selected tool
      switch (selectedTool.urlSlug) {
        case 'add-page-numbers':
          processedData = await api.addPageNumbers(
            selectedFiles[0],
            formData.position || 'footer-center',
            formData.startNumber || '1'
          );
          break;
          
        case 'compress-pdf':
          processedData = await api.compressPdf(
            selectedFiles[0],
            formData.quality || 'ebook'
          );
          break;
          
        case 'extract-pdf-images':
          processedData = await api.extractPdfImages(selectedFiles[0]);
          break;
          
        case 'images-to-pdf':
          processedData = await api.imagesToPdf(
            selectedFiles,
            formData.oneImagePerPage !== false
          );
          break;
          
        case 'jpg-to-pdf':
          processedData = await api.jpgToPdf(selectedFiles);
          break;
          
        case 'merge-pdf':
          processedData = await api.mergePdf(selectedFiles);
          break;
          
        case 'pdf-overlay-watermark':
          if (!watermarkFile) {
            throw new Error('Please select a watermark file');
          }
          processedData = await api.pdfOverlayWatermark(
            selectedFiles[0],
            watermarkFile,
            formData.underlay === true
          );
          break;
          
        case 'pdf-to-images':
          processedData = await api.pdfToImages(
            selectedFiles[0],
            formData.format || 'png',
            formData.dpi || 150
          );
          break;
          
        case 'pdf-to-word':
          processedData = await api.pdfToWord(selectedFiles[0]);
          break;
          
        case 'protect-pdf':
          if (!formData.password) {
            throw new Error('Password is required');
          }
          processedData = await api.protectPdf(
            selectedFiles[0],
            formData.password,
            formData.ownerPassword
          );
          break;
          
        case 'remove-pdf':
          if (!formData.pagesToRemove) {
            throw new Error('Please specify pages to remove');
          }
          processedData = await api.removePdf(
            selectedFiles[0],
            formData.pagesToRemove
          );
          break;
          
        case 'rotate-pdf-pages':
          if (!formData.pageRange || !formData.angle) {
            throw new Error('Page range and angle are required');
          }
          processedData = await api.rotatePdfPages(
            selectedFiles[0],
            formData.pageRange,
            formData.angle
          );
          break;
          
        case 'split-pdf':
          if (!formData.splitMethod || !formData.splitValue) {
            throw new Error('Split method and value are required');
          }
          processedData = await api.splitPdf(
            selectedFiles[0],
            formData.splitMethod,
            formData.splitValue
          );
          break;
          
        case 'unlock-pdf':
          if (!formData.password) {
            throw new Error('Password is required');
          }
          processedData = await api.unlockPdf(
            selectedFiles[0],
            formData.password
          );
          break;
          
        case 'web-optimize-pdf':
          processedData = await api.webOptimizePdf(selectedFiles[0]);
          break;
          
        case 'webpage-to-pdf':
          if (!formData.url) {
            throw new Error('URL is required');
          }
          processedData = await api.webpageToPdf(
            formData.url,
            formData.pageSize || 'A4',
            formData.orientation || 'Portrait'
          );
          break;
          
        default:
          throw new Error('Unsupported tool');
      }

      setFormData({}); // Reset form data
      setResult(processedData);
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An error occurred during processing');
    } finally {
      setIsProcessing(false);
    }
  };

  // Handle form data changes
  const handleFormDataChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Get SEO metadata for current tool
  const getCurrentSEOData = () => {
    if (!selectedTool) {
      return {
        title: 'PDF Toolkit - Free Online PDF Tools | BlueNotary',
        description: 'Transform, edit, and manage PDF files online for free. Merge, split, compress, convert, and more with BlueNotary\'s comprehensive PDF toolkit.'
      };
    }
    return seoMetadata[selectedTool.urlSlug] || {
      title: 'PDF Toolkit - Free Online PDF Tools | BlueNotary',
      description: 'Transform, edit, and manage PDF files online for free. Merge, split, compress, convert, and more with BlueNotary\'s comprehensive PDF toolkit.'
    };
  };

  return (
    <>
      <Helmet>
        <title>{getCurrentSEOData().title}</title>
        <meta name="description" content={getCurrentSEOData().description} />
      </Helmet>
      
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
        {/* Header */}
        <header className="bg-brand p-4 text-white">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">PDF Toolkit</h1>
            <div className="flex items-center space-x-4">
              <button onClick={toggleDarkMode} className="p-2">
                <Moon size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8"
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onDrop={handleDrop}>
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search tools..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-white bg-opacity-10 focus:outline-none"
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* File Upload Area */}
          {selectedTool && (
            <div
              className="mb-8 p-12 border-2 border-dashed rounded-lg text-center cursor-pointer hover:border-brand transition-colors"
              onClick={handleProcessFile}
            >
              {selectedFiles.length > 0 ? (
                <div className="flex flex-col items-center">
                  <FileText size={48} className="mb-4" />
                  <p className="text-lg mb-2">{selectedFiles[0].name}</p>
                  <button
                    className="px-4 py-2 bg-brand text-white rounded-lg hover:bg-opacity-90 mt-4"
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : 'Process File'}
                  </button>
                </div>
              ) : (
                <div>
                  <FileText size={48} className="mx-auto mb-4" />
                  <p className="text-lg mb-2">Drag and drop your PDF file here</p>
                  <p className="text-sm text-gray-500">or click to browse</p>
                </div>
              )}
            </div>
          )}

          {/* All Tools Section */}
          {!selectedTool && !searchQuery && (
            <h2 className="text-xl font-semibold mb-4">All PDF Tools</h2>
          )}

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(searchQuery ? filteredTools : pdfTools).map(tool => (
              <button
                key={tool.id}
                onClick={() => handleToolSelect(tool)}
                className="p-6 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20 transition"
              >
                <FileText size={32} className="mb-4 mx-auto" />
                <h3 className="text-lg font-medium">{tool.name}</h3>
              </button>
            ))}
          </div>

          {/* Processing Status */}
          {isProcessing && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <div className="bg-white p-6 rounded-lg text-gray-900">
                <p className="text-lg font-medium">Processing...</p>
              </div>
            </div>
          )}

          {/* Result */}
          {result && (
            <div className="mt-8 p-6 rounded-lg bg-green-500 bg-opacity-10">
              <div className="flex items-center space-x-2 mb-4">
                <Check className="text-green-500" size={24} />
                <h3 className="text-xl font-medium">Success!</h3>
              </div>
              <p>{result.message}</p>
              {result.downloadUrl && (
                <a
                  href={result.downloadUrl}
                  download
                  className="inline-flex items-center px-4 py-2 mt-4 bg-green-500 text-white rounded-lg hover:bg-green-600"
                >
                  <Download size={20} className="mr-2" />
                  Download Result
                </a>
              )}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-8 p-6 rounded-lg bg-red-500 bg-opacity-10">
              <div className="flex items-center space-x-2">
                <AlertCircle className="text-red-500" size={24} />
                <h3 className="text-xl font-medium text-red-500">Error</h3>
              </div>
              <p className="mt-2">{error}</p>
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default PDFToolkit;