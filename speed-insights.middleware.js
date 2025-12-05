/**
 * Vercel Speed Insights Express Middleware
 * 
 * This middleware integrates Vercel Speed Insights into an Express application.
 * It serves the Speed Insights client script and injects necessary configuration.
 * 
 * Usage in your Express app:
 *   const speedInsightsMiddleware = require('./speed-insights.middleware');
 *   app.use(speedInsightsMiddleware);
 */

const express = require('express');
const path = require('path');

/**
 * Creates a middleware for Vercel Speed Insights integration
 * @returns {Function} Express middleware function
 */
function createSpeedInsightsMiddleware() {
  const router = express.Router();

  // Serve the Speed Insights client script
  router.use('/speed-insights', express.static(path.join(__dirname, 'public')));

  // Middleware to inject Speed Insights script tag into HTML responses
  router.use((req, res, next) => {
    // Capture the original res.send method
    const originalSend = res.send;

    res.send = function(data) {
      // Only process HTML responses
      if (typeof data === 'string' && data.includes('</head>')) {
        // Inject Speed Insights script before closing </head> tag
        const speedInsightsScript = `
    <!-- Vercel Speed Insights -->
    <script type="module" src="/speed-insights/speed-insights.js"></script>
    <!-- End Vercel Speed Insights -->`;
        
        data = data.replace('</head>', `${speedInsightsScript}</head>`);
      }

      // Call the original send method with potentially modified data
      return originalSend.call(this, data);
    };

    next();
  });

  return router;
}

/**
 * Simpler alternative: Initialize Speed Insights server-side if needed
 * For most use cases, the client-side approach is preferred.
 */
function initializeSpeedInsights() {
  try {
    // Speed Insights is primarily a client-side integration
    // The server-side setup is mainly for middleware configuration
    console.log('[Vercel Speed Insights] Server-side setup ready');
  } catch (error) {
    console.warn('[Vercel Speed Insights] Setup warning:', error.message);
  }
}

module.exports = {
  createSpeedInsightsMiddleware,
  initializeSpeedInsights
};
