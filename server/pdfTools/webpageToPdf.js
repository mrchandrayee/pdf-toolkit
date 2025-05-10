const { spawn, exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const util = require('util');
const puppeteer = require('puppeteer');

const execPromise = util.promisify(exec);

/**
 * Always use Puppeteer for webpage to PDF conversion
 * This avoids dependency on external tools like wkhtmltopdf
 */
async function checkWkhtmltopdf() {
  // Skip checking for external dependencies
  // Always return false to use the Puppeteer fallback
  return { installed: false };
}

/**
 * Fallback method using Puppeteer when wkhtmltopdf isn't available
 */
async function puppeteerFallback(url, outputPath, options = {}) {
  console.log('Using Puppeteer fallback for webpage to PDF conversion');
  
  let browser;
  try {
    // Launch a headless browser
    browser = await puppeteer.launch({ 
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    });
    
    // Open a new page
    const page = await browser.newPage();
    
    // Set viewport size
    await page.setViewport({
      width: 1200,
      height: 800,
      deviceScaleFactor: 1,
    });
    
    // Navigate to the URL
    await page.goto(url, {
      waitUntil: 'networkidle2', // wait until network is idle
      timeout: 60000 // 60 seconds timeout
    });
    
    // Define PDF options
    const pdfOptions = {
      path: outputPath,
      format: options.pageSize || 'A4',
      landscape: options.orientation?.toLowerCase() === 'landscape',
      printBackground: true,
      margin: {
        top: '1cm',
        right: '1cm',
        bottom: '1cm',
        left: '1cm'
      }
    };
    
    // Generate PDF
    await page.pdf(pdfOptions);
    
    return outputPath;
  } catch (error) {
    throw new Error(`Puppeteer fallback conversion failed: ${error.message}`);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

/**
 * Convert a webpage (given by URL) to PDF.
 * Returns a Promise that resolves when the conversion is complete.
 */
async function webpageToPDF(url, outputPath, options = {}) {
  try {
    // Validate URL
    try {
      new URL(url); // This will throw if URL is invalid
    } catch (urlError) {
      throw new Error('Invalid URL provided');
    }
    
    // Create output directory if it doesn't exist
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Ensure output path has .pdf extension
    if (!outputPath.toLowerCase().endsWith('.pdf')) {
      outputPath = outputPath + '.pdf';
    }
    
    // Check if wkhtmltopdf is installed
    const wkhtml = await checkWkhtmltopdf();
    
    if (wkhtml.installed) {
      console.log('wkhtmltopdf found. Using it for webpage to PDF conversion.');
      return new Promise((resolve, reject) => {
        try {
          // Build wkhtmltopdf arguments
          const args = [];
          
          // Add options if provided
          if (options.pageSize) {
            args.push('--page-size', options.pageSize); // e.g., 'A4', 'Letter'
          }
          
          if (options.orientation) {
            args.push('--orientation', options.orientation); // 'Landscape' or 'Portrait'
          }
          
          // Add common options for better quality
          args.push('--enable-javascript');
          args.push('--javascript-delay', '1000'); // Wait 1 second for JavaScript to run
          args.push('--no-stop-slow-scripts');
          args.push('--disable-smart-shrinking');
          
          // Add URL and output path
          args.push(url);
          args.push(outputPath);
          
          // Use specific path if found on Windows
          const command = wkhtml.path || 'wkhtmltopdf';
          
          // Spawn wkhtmltopdf process
          const proc = spawn(command, args);
          
          let stdErr = '';
          
          proc.stderr.on('data', (data) => {
            stdErr += data.toString();
          });
          
          proc.on('error', (err) => {
            reject(new Error(`Error running wkhtmltopdf: ${err.message}`));
          });
          
          proc.on('close', (code) => {
            if (code !== 0) {
              reject(new Error(`wkhtmltopdf process exited with code ${code}: ${stdErr}`));
            } else {
              resolve(outputPath);
            }
          });
        } catch (error) {
          reject(new Error(`Failed to convert webpage to PDF: ${error.message}`));
        }
      });
    } else {
      console.warn('wkhtmltopdf not found. Using Puppeteer fallback method.');
      return await puppeteerFallback(url, outputPath, options);
    }
  } catch (error) {
    console.error('Webpage to PDF Error:', error);
    throw new Error(`Failed to convert webpage to PDF: ${error.message}`);
  }
}

module.exports = webpageToPDF;