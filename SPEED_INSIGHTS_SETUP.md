# Vercel Speed Insights Setup Guide

This project has been configured with Vercel Speed Insights to monitor and improve your web performance.

## What is Vercel Speed Insights?

Vercel Speed Insights is a performance monitoring tool that helps you:
- Measure Core Web Vitals (Largest Contentful Paint, First Input Delay, Cumulative Layout Shift)
- Track real user performance metrics
- Identify performance bottlenecks
- Monitor performance trends over time

## Integration Details

### 1. Package Installation
The `@vercel/speed-insights` package has been installed as a dependency:
```bash
npm install @vercel/speed-insights
```

### 2. Files Added

#### `/public/speed-insights.js`
- Client-side integration script
- Dynamically imports and initializes Vercel Speed Insights
- Runs only in the browser (client-side only)
- Handles errors gracefully if the package fails to load

#### `/speed-insights.js`
- Main integration module for Express application
- Provides utilities to setup Speed Insights in your app
- Serves the public files and injects scripts into HTML responses

#### `/speed-insights.middleware.js`
- Alternative middleware implementation
- Can be used for more advanced customization

### 3. How to Use in Your Express App

Add the following to your Express application entry point (where you initialize `app`):

```javascript
const express = require('express');
const speedInsights = require('./speed-insights');

const app = express();

// Set up Vercel Speed Insights integration
speedInsights.setupExpressIntegration(app);

// ... rest of your Express setup
```

### 4. Client-Side Behavior

The Speed Insights script (`/public/speed-insights.js`):
- Only runs in the browser (client-side only)
- Uses dynamic imports to load the `@vercel/speed-insights` module
- Calls `injectSpeedInsights()` to initialize performance monitoring
- Logs success/failure messages to the browser console

### 5. Performance Metrics Collected

Vercel Speed Insights collects:
- **Core Web Vitals**: LCP, FID, CLS
- **Performance Metrics**: First Paint, First Contentful Paint
- **Resource Timing**: Network request timings
- **Page Load Metrics**: Complete page load time
- **User Interactions**: Response times to user actions

### 6. Accessing Your Data

Once deployed to Vercel:
1. Visit your Vercel project dashboard
2. Navigate to the "Speed Insights" tab
3. View real-time performance metrics
4. Track trends and set performance budgets

## Important Notes

⚠️ **Client-Side Only**: The Speed Insights library must run on the client side (in the browser). It will not function on the server.

⚠️ **Vercel Deployment**: Speed Insights works best when your application is deployed to Vercel. Some features may not be available on other hosting platforms.

⚠️ **HTTPS Only**: Some metrics collection may be limited on HTTP (non-HTTPS) connections.

## Configuration

The integration is automatically configured when you:
1. Deploy to Vercel (recommended)
2. Add the `@vercel/speed-insights` package to your dependencies
3. Include the middleware in your Express app

For advanced configuration options, see the [Vercel Speed Insights documentation](https://vercel.com/docs/speed-insights).

## Troubleshooting

### Speed Insights Not Collecting Data
- Ensure your app is deployed to Vercel
- Check that the `@vercel/speed-insights` package is installed
- Verify the middleware is properly initialized in your Express app
- Check browser console for any error messages

### Missing Metrics
- Some metrics require a production deployment
- WebVitals data takes time to accumulate (typically 24+ hours)
- Ensure users are interacting with your site

### Script Not Loading
- Check that `/public/speed-insights.js` is being served correctly
- Verify that `setupExpressIntegration()` is called before other middleware
- Check network tab in browser DevTools for script loading errors

## Resources

- [Vercel Speed Insights Documentation](https://vercel.com/docs/speed-insights)
- [Web Vitals](https://web.dev/vitals/)
- [Performance Optimization Guide](https://vercel.com/docs/speed-insights/guides)
- [@vercel/speed-insights NPM Package](https://www.npmjs.com/package/@vercel/speed-insights)
