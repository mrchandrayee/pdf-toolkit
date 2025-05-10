import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Hook to safely use router hooks with a fallback
 * @returns {Object|null} The location object or null if outside router context
 */
const useSafeLocation = () => {
  try {
    return useLocation();
  } catch (error) {
    // If we're outside a router context, return null
    if (process.env.NODE_ENV === 'development') {
      console.warn('Analytics component is used outside Router context. Page views will not be tracked.');
    }
    return null;
  }
};

/**
 * Analytics component for tracking page views and events
 * This component will automatically track page views and can be used for other analytics events
 */
export const Analytics = () => {
  // Always call hooks at the top level, even if they might return null
  const location = useSafeLocation();
  
  // Track page views when route changes (only if location is available)
  useEffect(() => {
    if (!location) return; // Skip if no location (outside Router)
    
    // Track page view
    const trackPageView = () => {
      // In a production environment, you would integrate with your analytics provider here
      // For example, with Google Analytics:
      if (window.gtag) {
        window.gtag('config', 'GA-MEASUREMENT-ID', {
          page_path: location.pathname + location.search
        });
      }
      
      // For development logging:
      if (process.env.NODE_ENV === 'development') {
        console.log('📊 Page view:', location.pathname + location.search);
      }
    };
    
    trackPageView();
  }, [location]);
  
  return null; // This component doesn't render anything
};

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