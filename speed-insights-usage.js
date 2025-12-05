/*_______________________________________________________________________________________________________________________________________________________________________________________________________________________
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────── 
Vercel Speed Insights - Usage Examples
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────── 
This file demonstrates how to integrate Vercel Speed Insights into the DARK-SILENCE-MD bot
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────── 
*/

const express = require('express');
const { injectSpeedInsightsMiddleware, generateHTMLWithSpeedInsights } = require('./speed-insights');

// Example 1: Using middleware to inject Speed Insights into all HTML responses
function setupExpressWithSpeedInsights() {
  const app = express();
  const port = process.env.PORT || 3000;
  
  // Apply Speed Insights middleware globally
  app.use(injectSpeedInsightsMiddleware());
  
  // Your routes
  app.get('/', (req, res) => {
    const html = generateHTMLWithSpeedInsights(
      'DARK-SILENCE-MD',
      `
        <div class="emoji">🤖</div>
        <h1>DARK-SILENCE-MD</h1>
        <p>WhatsApp Bot is Running!</p>
        <p>✅ Bot Connected Successfully</p>
        <p>⚡ Powered by Silent_lover432</p>
      `
    );
    res.send(html);
  });
  
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
  
  return app;
}

// Example 2: Manual HTML generation with Speed Insights
function createStatusPage() {
  return generateHTMLWithSpeedInsights(
    'Bot Status - DARK-SILENCE-MD',
    `
      <div class="emoji">📊</div>
      <h1>Bot Status</h1>
      <p>Status: <strong>ACTIVE</strong></p>
      <p>Uptime: Connected</p>
      <p>Version: 1.0.3</p>
    `
  );
}

// Example 3: Integration with existing Express app
function addSpeedInsightsToExistingApp(app) {
  // Add middleware before your routes
  app.use(injectSpeedInsightsMiddleware());
  
  // Or modify specific routes to return HTML with Speed Insights
  app.get('/status', (req, res) => {
    res.send(createStatusPage());
  });
  
  return app;
}

// Export examples
module.exports = {
  setupExpressWithSpeedInsights,
  createStatusPage,
  addSpeedInsightsToExistingApp
};

/*
 * INTEGRATION INSTRUCTIONS:
 * 
 * To integrate Speed Insights into the main bot (index.js):
 * 
 * 1. Since index.js is obfuscated, you can create a new file (e.g., server.js) that wraps the bot:
 * 
 *    const { generateHTMLWithSpeedInsights } = require('./speed-insights');
 *    const express = require('express');
 *    const app = express();
 *    
 *    app.get('/', (req, res) => {
 *      const html = generateHTMLWithSpeedInsights(
 *        'DARK-SILENCE-MD',
 *        '<h1>Bot is Running</h1><p>✅ Connected</p>'
 *      );
 *      res.send(html);
 *    });
 * 
 * 2. For client-side usage (if you add a web dashboard):
 * 
 *    import { injectSpeedInsights } from '@vercel/speed-insights';
 *    injectSpeedInsights();
 * 
 * 3. The Speed Insights script will automatically:
 *    - Track Core Web Vitals (LCP, FID, CLS)
 *    - Monitor page load performance
 *    - Send data to Vercel Analytics dashboard
 * 
 * NOTE: Speed Insights requires the bot to be deployed on Vercel or have
 * the appropriate Vercel environment configuration to function fully.
 */
