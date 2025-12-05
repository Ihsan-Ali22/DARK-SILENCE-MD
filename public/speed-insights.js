/**
 * Vercel Speed Insights Client Integration
 * 
 * This file initializes Vercel Speed Insights on the client side.
 * It measures web performance metrics and sends them to Vercel.
 * 
 * This must run on the client side only (in the browser).
 * For more information, see: https://vercel.com/docs/speed-insights
 */

(function() {
  'use strict';
  
  // Only run on the client side
  if (typeof window === 'undefined') {
    return;
  }
  
  // Dynamically import and initialize Speed Insights
  import('@vercel/speed-insights')
    .then(module => {
      if (module.injectSpeedInsights) {
        module.injectSpeedInsights();
        console.log('[Vercel Speed Insights] Successfully initialized');
      }
    })
    .catch(error => {
      console.warn('[Vercel Speed Insights] Failed to load:', error);
    });
})();
