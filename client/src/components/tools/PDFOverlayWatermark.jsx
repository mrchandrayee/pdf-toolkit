import React, { useState } from 'react';
import PDFToolkitLayout from '../PDFToolkitLayout';
import FileUpload from '../FileUpload';
import api from '../../api/pdfAPI';

const PDFOverlayWatermark = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // SEO metadata for this tool
  const seoData = {
    title: 'Add Watermark to PDF - Free PDF Watermarking Tool | BlueNotary',
    description: 'Add image or text watermarks to your PDF documents for free. Protect your content with custom watermarks using BlueNotary\'s easy watermarking tool.'
  };

  // Custom fields for this tool
  const customFields = (formData, handleFormDataChange) => (
    <div className="space-y-4">
      <div>
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="underlay"
            checked={formData.underlay === true}
            onChange={handleFormDataChange}
            className="rounded"
          />
          <span className="text-sm">Place watermark behind content (underlay) instead of on top</span>
        </label>
      </div>
    </div>
  );

  const handleProcess = async ({ files, watermarkFile, formData }) => {
    if (!files || files.length === 0) {
      setError("Please select a PDF file");
      return;
    }

    if (!watermarkFile) {
      setError("Please select a watermark image");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const processedData = await api.pdfOverlayWatermark(
        files[0],
        watermarkFile,
        formData.underlay === true
      );
      
      setResult(processedData);
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An error occurred during processing');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <PDFToolkitLayout 
      title={seoData.title}
      description={seoData.description}
      activeToolSlug="pdf-overlay-watermark"
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Add Watermark to PDF</h1>
          <p className="text-gray-600">
            Add an image watermark to your PDF documents. Perfect for adding logos, branding, or confidentiality notices.
          </p>
        </div>
        
        <FileUpload
          onProcess={handleProcess}
          isProcessing={isProcessing}
          result={result}
          error={error}
          allowWatermark={true}
          customFields={customFields}
        />

        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-4">How to Add a Watermark to PDF</h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Upload the PDF file you want to watermark</li>
            <li>Upload an image to use as a watermark (PNG or JPG recommended)</li>
            <li>Choose whether to place the watermark on top of the content or behind it</li>
            <li>Click "Process File" to add the watermark</li>
            <li>Download your watermarked PDF document</li>
          </ol>
          
          <div className="mt-6 bg-blue-50 p-4 rounded-lg">
            <h3 className="font-medium mb-2">Best Practices for PDF Watermarks:</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Use transparent PNG images for best results</li>
              <li>Keep the watermark image simple and legible</li>
              <li>For confidential documents, consider using "CONFIDENTIAL" or "DRAFT" watermarks</li>
              <li>If your watermark is not visible, try the "underlay" option to place it behind the content</li>
            </ul>
          </div>
        </div>
      </div>
    </PDFToolkitLayout>
  );
};

export default PDFOverlayWatermark;