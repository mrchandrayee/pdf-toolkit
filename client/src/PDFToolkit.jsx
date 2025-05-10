ref={fileInputRef}
            type="file"
            onChange={handleFileInputChange}
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            multiple={['Merge PDF', 'Images to PDF', 'JPG to PDF'].includes(selectedTool?.name)}
          />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-white">
            {!selectedTool ? (
              <>
                <h1 className="text-4xl font-bold mb-6" style={{ color: "#FFFFFF" }}>PDF Toolkit</h1>
                <p className="text-xl mb-8">Select a tool to get started</p>
                
                <div className="grid grid-cols-2 gap-4 max-w-3xl">
                  {popularTools.map(tool => (
                    <button
                      key={tool.id}
                      onClick={() => handleToolSelect(tool)}
                      className="bg-white bg-opacity-10 hover:bg-opacity-20 p-6 rounded-lg text-center transition"
                    >
                      <FileText size={32} className="mx-auto mb-2" />
                      <p className="font-medium">{tool.name}</p>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="w-full max-w-3xl">
                <h2 className="text-3xl font-bold mb-6">{selectedTool.name}</h2>
                
                {/* Tool-specific UI */}
                {renderToolUI()}
                
                {/* File list if files are selected */}
                {selectedFiles.length > 0 ? (
                  <div className="mb-8">
                    <h3 className="text-xl font-medium mb-4">Selected Files</h3>
                    <ul className="bg-white bg-opacity-10 rounded-lg p-4">
                      {selectedFiles.map((file, index) => (
                        <li key={index} className="flex items-center py-2">
                          <FileText size={20} className="mr-2" />
                          <span>{file.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div 
                    className={`border-2 border-dashed rounded-lg p-10 mb-8 w-full text-center ${dragActive ? 'border-white' : 'border-white border-opacity-50'}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={triggerFileInput}
                  >
                    <Upload size={42} className="mx-auto mb-3" />
                    <div className="text-center">
                      <p className="text-lg font-medium">
                        {selectedTool.name.includes('Webpage') ? 'Enter URL above or upload HTML file' : 'Drop your PDF file here or click to browse'}
                      </p>
                    </div>
                  </div>
                )}
                
                {/* Process Button */}
                {(selectedFiles.length > 0 || selectedTool.name === 'Webpage to PDF' && formData.url) && (
                  <div className="text-center">
                    <button 
                      onClick={processPDF}
                      disabled={isProcessing}
                      className={`bg-white text-blue-700 font-medium px-8 py-3 rounded-lg hover:bg-opacity-90 transition ${isProcessing ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      {isProcessing ? 'Processing...' : `Process ${selectedTool.name.includes('to') ? selectedTool.name.split(' to ')[0] : 'PDF'}`}
                    </button>
                  </div>
                )}
                
                {/* Result or Error Display */}
                {renderResult()}
                {renderError()}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default PDFToolkit;import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { FileText, Upload, Search, Settings, Moon, Download, Check, AlertCircle } from 'lucide-react';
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

const PDFToolkit = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedTool, setSelectedTool] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [watermarkFile, setWatermarkFile] = useState(null);
  const [formData, setFormData] = useState({});
  
  const fileInputRef = useRef(null);
  const watermarkInputRef = useRef(null);
  const location = useLocation();
  
  // URL path to tool mapping
  const pathToToolMap = {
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
  
  // Brand color
  const brandColor = "#3b40d5";
  
  // List of PDF tools
  const pdfTools = [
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
    { id: 16, name: 'Webpage to PDF', urlSlug: 'webpage-to-pdf', icon: 'FileText' },
  ];
  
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
  }, [location.pathname]);
  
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
  
  // Get popular tools
  const popularTools = pdfTools.filter(tool => tool.popular);
  
  // Toggle dark/light mode
  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };
  
  // Handle tool selection (also update URL)
  const handleToolSelect = (tool) => {
    setSelectedTool(tool);
    // Update the URL when tool is selected from sidebar
    if (window.history && tool.urlSlug) {
      window.history.pushState({}, '', `/${tool.urlSlug}`);
    }
  };

  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Handle file drop
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };
  
  // Handle file input change
  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };
  
  // Handle watermark file input change
  const handleWatermarkInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setWatermarkFile(e.target.files[0]);
    }
  };
  
  // Handle files based on selected tool
  const handleFiles = (files) => {
    // Reset previous results
    setResult(null);
    setError(null);
    
    // Different file handling based on the tool
    if (['Merge PDF', 'Images to PDF', 'JPG to PDF'].includes(selectedTool?.name)) {
      // For tools that support multiple files
      setSelectedFiles(Array.from(files));
    } else {
      // For tools that only need one file
      setSelectedFiles([files[0]]);
    }
  };
  
  // Handle form input change
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  // Trigger file input click
  const triggerFileInput = () => {
    fileInputRef.current.click();
  };
  
  // Trigger watermark file input click
  const triggerWatermarkInput = () => {
    watermarkInputRef.current.click();
  };
  
  // Process the files using the selected tool
  const processPDF = async () => {
    if (!selectedTool) return;
    
    setIsProcessing(true);
    setResult(null);
    setError(null);
    
    try {
      let response;
      
      // Call the appropriate API endpoint based on the selected tool
      switch (selectedTool.name) {
        case 'Add page numbers':
          response = await api.addPageNumbers(selectedFiles[0], {
            position: formData.position || 'footer-center',
            startNumber: formData.startNumber || 1
          });
          break;
          
        case 'Compress PDF':
          response = await api.compressPdf(selectedFiles[0], formData.quality || 'ebook');
          break;
          
        case 'Extract PDF images':
          response = await api.extractPdfImages(selectedFiles[0]);
          break;
          
        case 'Images to PDF':
          response = await api.imagesToPdf(selectedFiles);
          break;
          
        case 'JPG to PDF':
          response = await api.jpgToPdf(selectedFiles);
          break;
          
        case 'Merge PDF':
          response = await api.mergePdf(selectedFiles);
          break;
          
        case 'PDF Overlay watermark':
          if (!watermarkFile) {
            throw new Error('Watermark file is required');
          }
          response = await api.pdfOverlayWatermark(
            selectedFiles[0], 
            watermarkFile, 
            formData.underlay === 'underlay'
          );
          break;
          
        case 'PDF to images':
          response = await api.pdfToImages(selectedFiles[0], formData.format || 'png', formData.dpi || 150);
          break;
          
        case 'PDF to Word':
          response = await api.pdfToWord(selectedFiles[0]);
          break;
          
        case 'Protect PDF':
          if (!formData.password) {
            throw new Error('Password is required');
          }
          response = await api.protectPdf(selectedFiles[0], formData.password);
          break;
          
        case 'Remove PDF':
          if (!formData.pagesToRemove) {
            throw new Error('Pages to remove must be specified');
          }
          response = await api.removePdf(selectedFiles[0], formData.pagesToRemove);
          break;
          
        case 'Rotate PDF pages':
          if (!formData.pageRange || !formData.angle) {
            throw new Error('Page range and rotation angle are required');
          }
          response = await api.rotatePdfPages(selectedFiles[0], formData.pageRange, parseInt(formData.angle, 10));
          break;
          
        case 'Split PDF':
          if (!formData.splitMethod || !formData.splitValue) {
            throw new Error('Split method and value are required');
          }
          response = await api.splitPdf(selectedFiles[0], formData.splitMethod, formData.splitValue);
          break;
          
        case 'Unlock PDF':
          if (!formData.password) {
            throw new Error('Password is required');
          }
          response = await api.unlockPdf(selectedFiles[0], formData.password);
          break;
          
        case 'Web optimize PDF':
          response = await api.webOptimizePdf(selectedFiles[0]);
          break;
          
        case 'Webpage to PDF':
          if (!formData.url) {
            throw new Error('URL is required');
          }
          response = await api.webpageToPdf(formData.url, {
            pageSize: formData.pageSize || 'A4',
            orientation: formData.orientation || 'Portrait'
          });
          break;
          
        default:
          throw new Error('Selected tool not implemented');
      }
      
      setResult(response);
    } catch (err) {
      setError(err.message || 'An error occurred during processing');
    } finally {
      setIsProcessing(false);
    }
  };
  
  // Render tool-specific UI based on the selected tool
  const renderToolUI = () => {
    if (!selectedTool) return null;
    
    switch (selectedTool.name) {
      case 'PDF Overlay watermark':
        return (
          <div className="mb-8">
            <h3 className="text-xl font-medium mb-4">Watermark Settings</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Upload Watermark File</label>
              <button 
                onClick={triggerWatermarkInput}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-md text-white flex items-center"
              >
                <Upload size={16} className="mr-2" /> 
                {watermarkFile ? watermarkFile.name : 'Upload Watermark Image or PDF'}
              </button>
              <input
                ref={watermarkInputRef}
                type="file"
                onChange={handleWatermarkInputChange}
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Watermark Position</label>
              <select 
                name="underlay"
                value={formData.underlay || 'overlay'}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full"
              >
                <option value="overlay">Overlay (on top)</option>
                <option value="underlay">Underlay (behind content)</option>
              </select>
            </div>
          </div>
        );
      
      case 'Protect PDF':
        return (
          <div className="mb-8">
            <h3 className="text-xl font-medium mb-4">Password Protection</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Set Password</label>
              <input 
                type="password"
                name="password"
                value={formData.password || ''}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full" 
                placeholder="Enter password to protect this file" 
              />
            </div>
          </div>
        );
      
      case 'Remove PDF':
        return (
          <div className="mb-8">
            <h3 className="text-xl font-medium mb-4">Remove Pages</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Pages to Remove</label>
              <input 
                type="text"
                name="pagesToRemove"
                value={formData.pagesToRemove || ''}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full" 
                placeholder="e.g., 2,5-7" 
              />
            </div>
            <p className="text-sm text-white opacity-70">
              Specify single pages (e.g., 2), ranges (e.g., 5-7), or both
            </p>
          </div>
        );
      
      case 'Rotate PDF pages':
        return (
          <div className="mb-8">
            <h3 className="text-xl font-medium mb-4">Rotate Pages</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Pages to Rotate</label>
              <input 
                type="text"
                name="pageRange"
                value={formData.pageRange || ''}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full" 
                placeholder="e.g., all, 1, or 2,4-6" 
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Rotation Angle</label>
              <select 
                name="angle"
                value={formData.angle || '90'}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full"
              >
                <option value="90">90° Clockwise</option>
                <option value="270">90° Counter-Clockwise</option>
                <option value="180">180°</option>
              </select>
            </div>
          </div>
        );
      
      case 'Split PDF':
        return (
          <div className="mb-8">
            <h3 className="text-xl font-medium mb-4">Split PDF</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Split Method</label>
              <select 
                name="splitMethod"
                value={formData.splitMethod || 'every'}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full mb-4"
              >
                <option value="every">Split every X pages</option>
                <option value="specific">Split at specific pages</option>
              </select>
              <input 
                type="text"
                name="splitValue"
                value={formData.splitValue || ''}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full" 
                placeholder="e.g., 5 (every 5 pages) or 2,7,12 (at these pages)" 
              />
            </div>
          </div>
        );
      
      case 'Unlock PDF':
        return (
          <div className="mb-8">
            <h3 className="text-xl font-medium mb-4">Unlock Protected PDF</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Password</label>
              <input 
                type="password"
                name="password"
                value={formData.password || ''}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full" 
                placeholder="Enter password to unlock this file" 
              />
            </div>
          </div>
        );
      
      case 'Webpage to PDF':
        return (
          <div className="mb-8">
            <h3 className="text-xl font-medium mb-4">Convert Webpage to PDF</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Website URL</label>
              <input 
                type="url"
                name="url"
                value={formData.url || ''}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full" 
                placeholder="https://example.com" 
              />
            </div>
          </div>
        );
      
      case 'Add page numbers':
        return (
          <div className="mb-8">
            <h3 className="text-xl font-medium mb-4">Page Numbers Settings</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Position</label>
              <select 
                name="position"
                value={formData.position || 'footer-center'}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full"
              >
                <option value="footer-center">Bottom Center</option>
                <option value="footer-left">Bottom Left</option>
                <option value="footer-right">Bottom Right</option>
                <option value="header-center">Top Center</option>
                <option value="header-left">Top Left</option>
                <option value="header-right">Top Right</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Start Number</label>
              <input 
                type="number"
                name="startNumber"
                value={formData.startNumber || '1'}
                onChange={handleInputChange}
                className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md w-full" 
                min="1"
              />
            </div>
          </div>
        );
      
      default:
        // No additional UI needed for these tools
        return null;
    }
  };
  
  // Get current SEO metadata based on selected tool
  const getCurrentSEOData = () => {
    if (!selectedTool) {
      return {
        title: 'Free PDF Tools - Edit & Convert PDFs | BlueNotary',
        description: 'Free PDF tools to modify, convert, and optimize your PDF documents. No installation, no registration required.',
      };
    }
    
    return seoMetadata[selectedTool.urlSlug] || {
      title: 'Free PDF Tools - Edit & Convert PDFs | BlueNotary',
      description: 'Free PDF tools to modify, convert, and optimize your PDF documents. No installation, no registration required.',
    };
  };
  
  // Render result UI
  const renderResult = () => {
    if (!result) return null;
    
    return (
      <div className="mt-8 p-6 bg-white bg-opacity-10 rounded-lg">
        <div className="flex items-center mb-4">
          <Check size={24} className="text-green-300 mr-2" />
          <h3 className="text-xl font-medium">Success!</h3>
        </div>
        
        <p className="mb-4">{result.message || 'Operation completed successfully.'}</p>
        
        {result.downloadUrl && (
          <a 
            href={result.downloadUrl}
            className="inline-flex items-center bg-white text-blue-700 px-4 py-2 rounded-md hover:bg-opacity-90"
            download
          >
            <Download size={18} className="mr-2" />
            Download File
          </a>
        )}
      </div>
    );
  };
  
  // Render error UI
  const renderError = () => {
    if (!error) return null;
    
    return (
      <div className="mt-8 p-6 bg-red-500 bg-opacity-20 rounded-lg">
        <div className="flex items-center mb-4">
          <AlertCircle size={24} className="text-red-300 mr-2" />
          <h3 className="text-xl font-medium">Error</h3>
        </div>
        
        <p>{error}</p>
      </div>
    );
  };
  
  const seo = getCurrentSEOData();
  
  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={`https://bluenotary.us/${selectedTool?.urlSlug || ''}`} />
      </Helmet>
      
      <div className="flex h-screen w-full overflow-hidden rounded-lg" style={{ 
        backgroundColor: darkMode ? '#171719' : '#FFFFFF'
      }}>
        {/* Left sidebar with PDF tools */}
        <div className="w-80 h-full flex flex-col bg-white">
          {/* Logo and app title */}
          <div className="p-6">
            <div className="w-full h-12 bg-gray-200 flex items-center justify-center mb-4">
              <p className="text-gray-400">Logo placeholder</p>
            </div>
            <h1 className="text-2xl font-bold" style={{ color: "#3b40d5" }}>
              PDF Toolkit
            </h1>
            <p className="text-sm mt-1 text-gray-600">
              All your PDF needs in one place
            </p>
          </div>
          
          {/* Search bar */}
          <div className="px-6 py-3">
            <div className="flex items-center rounded-md px-3 py-2 bg-gray-100">
              <Search size={18} className="text-gray-400" />
              <input 
                type="text" 
                placeholder="Search tools..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ml-2 bg-transparent border-none w-full focus:outline-none text-gray-700"
              />
            </div>
          </div>
          
          {/* Tools list */}
          <div className="flex-1 overflow-y-auto mt-4">
            <div className="px-6">
              <p className="text-xs uppercase font-semibold mb-3 text-gray-500">
                PDF TOOLS
              </p>
              <ul>
                {filteredTools.map(tool => (
                  <li key={tool.id}>
                    <button 
                      onClick={() => handleToolSelect(tool)}
                      className="w-full py-3 flex items-center text-left text-gray-800 hover:text-gray-900 transition"
                      style={{ 
                        color: selectedTool?.id === tool.id ? brandColor : undefined,
                      }}
                    >
                      <FileText 
                        size={20} 
                        className="mr-3" 
                        style={{ 
                          color: selectedTool?.id === tool.id ? brandColor : 'currentColor'
                        }}
                      />
                      <span style={{ 
                        fontWeight: selectedTool?.id === tool.id ? '500' : 'normal'
                      }}>
                        {tool.name}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Footer with theme toggle */}
          <div className="p-4 flex justify-between items-center border-t border-gray-100">
            <button onClick={toggleDarkMode} className="flex items-center text-sm text-gray-700">
              <Moon size={18} className="mr-2" />
              Dark mode
            </button>
            <button className="text-sm flex items-center text-gray-700">
              <Settings size={18} />
            </button>
          </div>
        </div>
        
        {/* Main content area */}
        <div className="flex-1 h-full relative" style={{ 
          backgroundColor: "#3b40d5",
        }}>
          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileInputChange}
            accept=".pdf,.jpg,.jpeg,.png"