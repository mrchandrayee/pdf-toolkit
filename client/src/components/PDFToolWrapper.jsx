import React from 'react';
import { Box, Typography, Paper, Divider, Chip, useTheme, Alert, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import PDFToolLayout from './PDFToolLayout';
import { InfoOutlined, WarningAmber, TipsAndUpdates, AccessTimeOutlined } from '@mui/icons-material';
import { getToolGuidance } from '../utils/toolGuidance';
import SEO from './SEO';

/**
 * PDFToolWrapper - A standardized wrapper for all PDF tool components
 * This component provides a consistent structure for all PDF tools while allowing
 * customized input/output sections based on each tool's specific requirements
 * 
 * @param {Object} props
 * @param {string} props.toolName - The name of the tool
 * @param {string} props.description - Brief description of what the tool does
 * @param {React.ReactNode} props.inputSection - Customized input UI for the tool
 * @param {React.ReactNode} props.outputSection - Customized output UI for the tool (optional)
 * @param {React.ReactNode} props.additionalContent - Any additional content specific to this tool (optional)
 * @param {Object} props.toolConfig - Additional tool configuration (instructions, etc)
 * @param {boolean} props.isPro - Whether this is a premium feature
 * @param {string} props.toolSlug - URL slug for the tool (e.g. 'merge-pdf')
 */
const PDFToolWrapper = ({
  toolName,
  description,
  inputSection,
  outputSection = null,
  additionalContent = null,
  toolConfig = {},
  isPro = false,
  toolSlug
}) => {
  const theme = useTheme();

  // Get standardized guidance for this tool
  const guidance = toolSlug ? getToolGuidance(toolSlug) : null;

  // Default tool instructions if not provided
  const defaultInstructions = guidance ? guidance.instructions : [
    "Upload your file(s) using the form below",
    "Configure any tool-specific options",
    "Click on Process button to start",
    "Download your processed file when ready"
  ];

  // Merge default config with provided config
  const config = {
    instructions: toolConfig.instructions || defaultInstructions,
    infoContent: toolConfig.infoContent || "Your files are processed securely and deleted from our servers after 24 hours.",
    stats: toolConfig.stats || { usageCount: 0 }
  };

  return (
    <>
      {/* SEO Component with proper metadata and structured data */}
      {toolSlug && <SEO toolSlug={toolSlug} />}
      
      <PDFToolLayout
        toolName={toolName}
        description={description}
        instructions={config.instructions}
        infoContent={config.infoContent}
        stats={config.stats}
        isPro={isPro}
      >
        {/* Guidance Box (if available) */}
        {guidance && (
          <Box sx={{ mb: 4 }}>
            <Paper elevation={0} variant="outlined" sx={{ p: 3 }}>
              {/* Tool Input/Output Information */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" gutterBottom>
                  About This Tool
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {guidance.inputRequirements && (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                      <Typography variant="subtitle2" sx={{ minWidth: 120 }}>
                        Input Required:
                      </Typography>
                      <Typography variant="body2">
                        {guidance.inputRequirements}
                      </Typography>
                    </Box>
                  )}
                  
                  {guidance.supportedInputs?.description && (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                      <Typography variant="subtitle2" sx={{ minWidth: 120 }}>
                        Supported Files:
                      </Typography>
                      <Typography variant="body2">
                        {guidance.supportedInputs.description}
                      </Typography>
                    </Box>
                  )}
                  
                  {guidance.outputFormat?.description && (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                      <Typography variant="subtitle2" sx={{ minWidth: 120 }}>
                        Output Format:
                      </Typography>
                      <Typography variant="body2">
                        {guidance.outputFormat.description}
                      </Typography>
                    </Box>
                  )}
                  
                  {guidance.maxFileSize && (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                      <Typography variant="subtitle2" sx={{ minWidth: 120 }}>
                        Maximum Size:
                      </Typography>
                      <Typography variant="body2">
                        {guidance.maxFileSize}
                      </Typography>
                    </Box>
                  )}
                  
                  {guidance.processingTime && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <AccessTimeOutlined fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        Processing time: {guidance.processingTime}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>

              {/* Tips and Limitations */}
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
                {/* Tips Section */}
                {guidance.tips && (
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                      <TipsAndUpdates fontSize="small" color="primary" />
                      <Typography variant="subtitle2">Tips for Best Results</Typography>
                    </Box>
                    <Typography variant="body2">
                      {guidance.tips}
                    </Typography>
                  </Box>
                )}
                
                {/* Limitations Section */}
                {guidance.limitations && guidance.limitations.length > 0 && (
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                      <WarningAmber fontSize="small" color="warning" />
                      <Typography variant="subtitle2">Limitations</Typography>
                    </Box>
                    <List dense disablePadding>
                      {guidance.limitations.map((limitation, index) => (
                        <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
                          <ListItemText 
                            primary={<Typography variant="body2">{limitation}</Typography>} 
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                )}
              </Box>
            </Paper>
          </Box>
        )}

        {/* Input Section - Tool-specific form/dropzone/inputs */}
        <Box sx={{ mb: outputSection ? 5 : 0 }}>
          <Paper elevation={0} variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Process Your File
            </Typography>
            {inputSection}
          </Paper>
        </Box>
        
        {/* Output Section - Only shown when there are results */}
        {outputSection && (
          <Paper elevation={0} variant="outlined" sx={{ 
            p: 3, 
            mb: 4,
            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'
          }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
              Tool Output
            </Typography>
            {outputSection}
          </Paper>
        )}
        
        {/* Additional Content - Any tool-specific extra content */}
        {additionalContent && additionalContent}
      </PDFToolLayout>
    </>
  );
};

export default PDFToolWrapper;