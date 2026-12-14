/**
 * Template Data Configuration
 * 
 * This file contains all data used in templates.
 * Organized by component/layout for easy maintenance.
 */

// Determine if we're building for production
const isProd = process.env.NODE_ENV === 'production' || process.env.BUILD_MODE === 'production';
// The dev server compiles this URL to CSS. It stays a stylesheet link so the
// browser waits for it before painting. Importing it from a module script
// applies it only after the first paint.
const devStylesheet = '/m/_scss/site.min.scss?direct';

export default {
  // ============================================================================
  // MASTER LAYOUT DATA
  // Used in: m/_templates/shared/layouts/master.hbs
  // ============================================================================
  layout: {
    siteName: 'My Website',
    year: new Date().getFullYear(),
    buildTime: new Date().toISOString(),
    // Relative in production. In dev, a direct stylesheet link so the first paint is styled.
    cssPath: isProd ? './m/css/site.min.css' : devStylesheet,
    // Set to a woff2 URL to emit a preload. Empty leaves the tag out.
    fontPreloadPath: '',
    preJsPath: isProd ? './m/js/pre.min.js' : '/m/js/entries/pre.js',
    postJsPath: isProd ? './m/js/post.min.js' : '/m/js/entries/post.js',
  },

  // ============================================================================
  // HEADER COMPONENT DATA  
  // Used in: m/_templates/shared/components/header.hbs
  // ============================================================================
  header: {
    // Add header-specific data here
    // Example: logo path, tagline, etc.
  },

  // ============================================================================
  // MENU COMPONENT DATA
  // Used in: m/_templates/shared/components/menu.hbs
  // ============================================================================
  menu: {
    menuItems: [
      { label: 'Home', url: 'index.html' },
    ],
  },

  // ============================================================================
  // FOOTER COMPONENT DATA
  // Used in: m/_templates/shared/components/footer.hbs
  // ============================================================================
  footer: {
    author: 'Your Name',
    // Add footer-specific data here
    // Example: social links, copyright info, etc.
  },

  // ============================================================================
  // Add more components here as needed
  // ============================================================================
};


