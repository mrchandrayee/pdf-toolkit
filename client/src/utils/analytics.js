/**
 * PDF Toolkit Analytics Utilities
 * 
 * This file contains utility functions for tracking analytics events
 * throughout the PDF Toolkit application.
 */

/**
 * Utility function to track custom events
 * @param {string} eventName - Name of the event to track
 * @param {object} eventData - Additional data associated with the event
 */
export const trackEvent = (eventName, eventData = {}) => {
  // In a production environment, you would send this to your analytics provider
  // For example, with Google Analytics:
  if (window.gtag) {
    window.gtag('event', eventName, eventData);
  }
  
  // For development logging:
  if (process.env.NODE_ENV === 'development') {
    console.log(`📊 Event: ${eventName}`, eventData);
  }
};

/**
 * Utility function to track PDF processing events
 * @param {string} toolName - Name of the PDF tool being used
 * @param {string} action - The action being performed (started, completed, error)
 * @param {object} data - Additional data about the event
 */
export const trackPDFProcessing = (toolName, action, data = {}) => {
  trackEvent(`pdf_${toolName}_${action}`, data);
};

/**
 * Utility function to track feature usage
 * @param {string} featureName - Name of the feature being used
 */
export const trackFeatureUsage = (featureName, data = {}) => {
  trackEvent(`feature_${featureName}_used`, data);
};

/**
 * Utility function to track errors
 * @param {string} errorType - Type of error that occurred
 * @param {string} errorMessage - Error message details
 * @param {object} additionalData - Any additional data about the error context
 */
export const trackError = (errorType, errorMessage, additionalData = {}) => {
  trackEvent('error_occurred', {
    error_type: errorType,
    error_message: errorMessage,
    ...additionalData
  });
};