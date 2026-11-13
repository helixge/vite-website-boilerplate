/**
 * Template Data Configuration
 * 
 * This file contains all data used in templates.
 * Organized by component/layout for easy maintenance.
 */

// Determine if we're building for production
const isProd = process.env.NODE_ENV === 'production' || process.env.BUILD_MODE === 'production';
// Vite dev server injects CSS from pre.js. Leave the stylesheet link out there
// so styles are not applied twice. Static builds still emit a real <link>.
const isDevServer = process.env.DEV_SERVER === '1';

export default {
  // ============================================================================
  // MASTER LAYOUT DATA
  // Used in: m/_templates/shared/layouts/master.hbs
  // ============================================================================
  layout: {
    siteName: 'My Website',
    year: new Date().getFullYear(),
    buildTime: new Date().toISOString(),
    // Asset paths - relative in production, absolute in static dev builds.
    // Empty during the Vite dev server; pre.js imports the stylesheet instead.
    cssPath: isDevServer ? '' : (isProd ? './m/css/site.min.css' : '/m/_scss/site.min.scss'),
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
      { label: 'Home', url: '/', active: true },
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


