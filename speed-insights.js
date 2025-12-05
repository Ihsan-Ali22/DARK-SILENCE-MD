/**
 * Vercel Speed Insights Integration Module
 * 
 * This module provides utilities to integrate Vercel Speed Insights into the application.
 * 
 * Vercel Speed Insights helps you understand your website's performance by collecting
 * metrics like Core Web Vitals, First Input Delay, and other user experience metrics.
 * 
 * For more information, see: https://vercel.com/docs/speed-insights
 * 
 * Usage:
 *   const speedInsights = require('./speed-insights');
 *   
 *   // In your Express app setup:
 *   app.use(express.static(path.join(__dirname, 'public')));
 *   speedInsights.setupExpressIntegration(app);
 */

const express = require('express');
const path = require('path');

/**
 * Setup Express integration for Vercel Speed Insights
 * This serves the client script and injects it into HTML responses
 * 
 * @param {Object} app - Express application instance
 * @returns {void}
 */
function setupExpressIntegration(app) {
  try {
    // Ensure the public directory is served as static files
    app.use(express.static(path.join(__dirname, 'public')));

    // Middleware to inject Speed Insights script into HTML responses
    app.use((req, res, next) => {
      // Only intercept response methods if client asked for HTML
      if (req.accepts('html')) {
        const originalSend = res.send;
        
        res.send = function(data) {
          if (typeof data === 'string' && data.includes('</head>')) {
            // Inject Speed Insights script before closing </head> tag
            const speedInsightsScript = `
    <!-- Vercel Speed Insights -->
    <script type="module" src="/speed-insights/speed-insights.js"></script>
    <!-- End Vercel Speed Insights -->`;
            
            data = data.replace('</head>', `${speedInsightsScript}</head>`);
          } else if (typeof data === 'string' && !data.includes('</html>')) {
            // If no </head> but it's HTML-like content, just serve it as-is
            // This handles API responses and other non-HTML data
          }

          return originalSend.call(this, data);
        };
      }

      next();
    });

    console.log('[Vercel Speed Insights] Express integration initialized successfully');
  } catch (error) {
    console.error('[Vercel Speed Insights] Failed to setup Express integration:', error.message);
  }
}

/**
 * Get the Speed Insights middleware as a router
 * @returns {Object} Express router with Speed Insights middleware
 */
function getSpeedInsightsRouter() {
  const router = express.Router();
  
  // Serve Speed Insights static files
  router.use(express.static(path.join(__dirname, 'public')));
  
  return router;
}

/**
 * Verify that Vercel Speed Insights is properly installed
 * @returns {Boolean} True if package is available
 */
function isSpeedInsightsAvailable() {
  try {
    require.resolve('@vercel/speed-insights');
    return true;
  } catch {
    return false;
  }
}

module.exports = {
  setupExpressIntegration,
  getSpeedInsightsRouter,
  isSpeedInsightsAvailable
};
