import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/pdf';

const api = {
  // Add page numbers to PDF
  addPageNumbers: async (file, position, startNumber) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('position', position || 'footer-center');
    formData.append('startNumber', startNumber || '1');
    const response = await axios.post(`${API_BASE_URL}/add-page-numbers`, formData);
    return response.data;
  },

  // Compress PDF
  compressPdf: async (file, quality) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('quality', quality || 'ebook');
    const response = await axios.post(`${API_BASE_URL}/compress-pdf`, formData);
    return response.data;
  },

  // Extract images from PDF
  extractPdfImages: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axios.post(`${API_BASE_URL}/extract-pdf-images`, formData);
    return response.data;
  },

  // Convert images to PDF
  imagesToPdf: async (files, options = {}) => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    
    // Add all configuration options
    if (options.pageSize) formData.append('pageSize', options.pageSize);
    if (options.orientation) formData.append('orientation', options.orientation);
    if (options.margin) formData.append('margin', options.margin);
    if (options.fitToPage !== undefined) formData.append('fitToPage', options.fitToPage.toString());
    
    const response = await axios.post(`${API_BASE_URL}/images-to-pdf`, formData);
    return response.data;
  },

  // Convert JPG to PDF
  jpgToPdf: async (files, options = {}) => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    
    // Add all configuration options
    if (options.pageSize) formData.append('pageSize', options.pageSize);
    if (options.quality) formData.append('quality', options.quality);
    if (options.oneImagePerPage !== undefined) formData.append('oneImagePerPage', options.oneImagePerPage.toString());
    if (options.fitToPage !== undefined) formData.append('fitToPage', options.fitToPage.toString());
    
    const response = await axios.post(`${API_BASE_URL}/jpg-to-pdf`, formData);
    return response.data;
  },

  // Merge PDFs
  mergePdf: async (files) => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    const response = await axios.post(`${API_BASE_URL}/merge-pdf`, formData);
    return response.data;
  },

  // Add watermark to PDF
  pdfOverlayWatermark: async (file, watermarkFile, underlay = false) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('watermark', watermarkFile);
    formData.append('underlay', underlay.toString());
    const response = await axios.post(`${API_BASE_URL}/pdf-overlay-watermark`, formData);
    return response.data;
  },

  // Convert PDF to images
  pdfToImages: async (file, format = 'png', dpi = 150) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('format', format);
    formData.append('dpi', dpi.toString());
    const response = await axios.post(`${API_BASE_URL}/pdf-to-images`, formData);
    return response.data;
  },

  // Convert PDF to Word
  pdfToWord: async (file, options = {}) => {
    const formData = new FormData();
    formData.append('file', file);
    
    // Add the new configuration options
    if (options.preserveFormatting !== undefined) formData.append('preserveFormatting', options.preserveFormatting.toString());
    if (options.includeImages !== undefined) formData.append('includeImages', options.includeImages.toString());
    
    const response = await axios.post(`${API_BASE_URL}/pdf-to-word`, formData);
    return response.data;
  },

  // Add password protection to PDF
  protectPdf: async (file, password, ownerPassword = null) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('password', password);
    if (ownerPassword) {
      formData.append('ownerPassword', ownerPassword);
    }
    const response = await axios.post(`${API_BASE_URL}/protect-pdf`, formData);
    return response.data;
  },

  // Remove pages from PDF
  removePdf: async (file, pagesToRemove) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('pagesToRemove', pagesToRemove);
    const response = await axios.post(`${API_BASE_URL}/remove-pdf`, formData);
    return response.data;
  },

  // Rotate PDF pages
  rotatePdfPages: async (file, pageRange, angle) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('pageRange', pageRange);
    formData.append('angle', angle.toString());
    const response = await axios.post(`${API_BASE_URL}/rotate-pdf-pages`, formData);
    return response.data;
  },

  // Split PDF
  splitPdf: async (file, splitMethod, splitValue) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('splitMethod', splitMethod);
    formData.append('splitValue', splitValue);
    const response = await axios.post(`${API_BASE_URL}/split-pdf`, formData);
    return response.data;
  },

  // Remove password from PDF
  unlockPdf: async (file, password) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('password', password);
    const response = await axios.post(`${API_BASE_URL}/unlock-pdf`, formData);
    return response.data;
  },

  // Optimize PDF for web
  webOptimizePdf: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axios.post(`${API_BASE_URL}/web-optimize-pdf`, formData);
    return response.data;
  },

  // Convert webpage to PDF
  webpageToPdf: async (url, pageSize = 'A4', orientation = 'Portrait') => {
    // Send as JSON instead of FormData to ensure proper handling
    const response = await axios.post(`${API_BASE_URL}/webpage-to-pdf`, {
      url,
      pageSize,
      orientation
    });
    return response.data;
  }
};

export default api;