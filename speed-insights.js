/*_______________________________________________________________________________________________________________________________________________________________________________________________________________________
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────── 
Vercel Speed Insights Integration Module
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────── 
This module provides integration for Vercel Speed Insights in the DARK-SILENCE-MD bot.
For the Express server, this provides a middleware to inject the Speed Insights script.
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────── 
*/

/**
 * Middleware to inject Vercel Speed Insights into HTML responses
 * This middleware intercepts responses and adds the Speed Insights script tag
 * 
 * @returns {Function} Express middleware function
 */
function injectSpeedInsightsMiddleware() {
  return (req, res, next) => {
    const originalSend = res.send;
    
    res.send = function(data) {
      // Only inject for HTML responses
      const contentType = res.get('Content-Type') || '';
      
      if (contentType.includes('text/html') && typeof data === 'string') {
        // Inject Speed Insights script before closing body tag
        const speedInsightsScript = `
    <script>
      window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
    </script>
    <script defer src="/_vercel/speed-insights/script.js"></script>`;
        
        if (data.includes('</body>')) {
          data = data.replace('</body>', `${speedInsightsScript}\n</body>`);
        } else if (data.includes('</html>')) {
          data = data.replace('</html>', `${speedInsightsScript}\n</html>`);
        } else {
          // If no body or html tag, append the script
          data += speedInsightsScript;
        }
      }
      
      originalSend.call(this, data);
    };
    
    next();
  };
}

/**
 * Returns HTML with Speed Insights integrated
 * Use this for pages that need Speed Insights tracking
 * 
 * @param {string} title - Page title
 * @param {string} content - HTML content
 * @returns {string} Complete HTML page with Speed Insights
 */
function generateHTMLWithSpeedInsights(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }
        .container {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            padding: 40px;
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
            border: 1px solid rgba(255, 255, 255, 0.18);
            text-align: center;
            max-width: 600px;
        }
        h1 {
            margin: 0 0 20px 0;
            font-size: 2.5em;
        }
        p {
            font-size: 1.2em;
            line-height: 1.6;
        }
        .emoji {
            font-size: 3em;
            margin: 20px 0;
        }
    </style>
</head>
<body>
    <div class="container">
        ${content}
    </div>
    
    <!-- Vercel Speed Insights -->
    <script>
      window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
    </script>
    <script defer src="/_vercel/speed-insights/script.js"></script>
</body>
</html>`;
}

/**
 * Client-side Speed Insights initialization for browser contexts
 * Note: This requires @vercel/speed-insights package to be installed
 * 
 * For Node.js server-side usage, use the middleware or HTML generator instead
 */
function injectSpeedInsightsClient() {
  if (typeof window !== 'undefined') {
    // Client-side initialization
    try {
      const { injectSpeedInsights } = require('@vercel/speed-insights');
      injectSpeedInsights();
      console.log('Vercel Speed Insights initialized');
    } catch (error) {
      console.warn('Failed to initialize Vercel Speed Insights:', error.message);
    }
  } else {
    console.warn('injectSpeedInsightsClient should only be called in browser environments');
  }
}

module.exports = {
  injectSpeedInsightsMiddleware,
  generateHTMLWithSpeedInsights,
  injectSpeedInsightsClient
};
