import React, { useState, useMemo } from 'react';
import { 
  Route,
  createRoutesFromElements,
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { HelmetProvider } from 'react-helmet-async';
import HomePage from './components/HomePage';
import AddPageNumbers from './components/tools/AddPageNumbers';
import CompressPDF from './components/tools/CompressPDF'; 
import MergePDF from './components/tools/MergePDF';
import WebpageToPDF from './components/tools/WebpageToPDF';
import PDFOverlayWatermark from './components/tools/PDFOverlayWatermark';
import ImagesToPDF from './components/tools/ImagesToPDF';
import JPGToPDF from './components/tools/JPGToPDF';
import PDFToWord from './components/tools/PDFToWord';
import ProtectPDF from './components/tools/ProtectPDF';
import RemovePDF from './components/tools/RemovePDF';
import RotatePDFPages from './components/tools/RotatePDFPages';
import SplitPDF from './components/tools/SplitPDF';
import UnlockPDF from './components/tools/UnlockPDF';
import WebOptimizePDF from './components/tools/WebOptimizePDF';
import PDFToolkit from './components/PDFToolkit'; 
import AppLayout from './components/AppLayout';
import createAppTheme from './theme';
import { Analytics } from './components/Analytics';

function App() {
  // State to manage theme mode (light/dark)
  const [mode, setMode] = useState('light');
  
  // Create theme based on current mode
  const theme = useMemo(() => createAppTheme(mode), [mode]);
  
  // Toggle theme between light and dark
  const toggleDarkMode = () => {
    setMode(prevMode => prevMode === 'light' ? 'dark' : 'light');
  };

  // Create router with future flags to resolve warnings
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route element={<AppLayout toggleDarkMode={toggleDarkMode} darkMode={mode === 'dark'} />}>
        {/* Main route - Home page */}
        <Route path="/" element={<HomePage />} />
        
        {/* Tool listing page */}
        <Route path="/tools" element={<HomePage />} />
        
        {/* Tool-specific routes with dedicated components */}
        <Route path="/add-page-numbers" element={<AddPageNumbers />} />
        <Route path="/compress-pdf" element={<CompressPDF />} />
        <Route path="/merge-pdf" element={<MergePDF />} />
        <Route path="/webpage-to-pdf" element={<WebpageToPDF />} />
        <Route path="/pdf-overlay-watermark" element={<PDFOverlayWatermark />} />
        <Route path="/images-to-pdf" element={<ImagesToPDF />} />
        <Route path="/jpg-to-pdf" element={<JPGToPDF />} />
        <Route path="/pdf-to-word" element={<PDFToWord />} />
        <Route path="/protect-pdf" element={<ProtectPDF />} />
        <Route path="/remove-pdf" element={<RemovePDF />} />
        <Route path="/rotate-pdf-pages" element={<RotatePDFPages />} />
        <Route path="/split-pdf" element={<SplitPDF />} />
        <Route path="/unlock-pdf" element={<UnlockPDF />} />
        <Route path="/web-optimize-pdf" element={<WebOptimizePDF />} />    
        
        <Route path="/extract-pdf-images" element={<PDFToolkit />} />
        <Route path="/pdf-to-images" element={<PDFToolkit />} />
      </Route>
    ),
    {
      future: {
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }
    }
  );

  return (
    <HelmetProvider>
      <ThemeProvider theme={theme}>
        {/* CssBaseline provides a consistent baseline styles across browsers */}
        <CssBaseline />
        <RouterProvider router={router} />
        <Analytics />
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;