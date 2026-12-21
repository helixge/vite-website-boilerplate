import { defineConfig } from 'vite';
import { resolve } from 'path';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';

export default defineConfig(({ command, mode }) => {
  const isProd = mode === 'production';

  return {
    // Production CSS and JS sit in m/, and the site is not always the
    // domain root. A relative base keeps font and image URLs beside those files.
    base: command === 'build' ? './' : '/',
    root: '.',
    publicDir: false, // Static assets (m/f, m/i, m/u) handled by build script
    
    plugins: [
      {
        name: 'site-css-from-html-in-dev',
        apply: 'serve',
        transform(code, id) {
          const file = id.split('?')[0].replaceAll('\\', '/');
          if (!file.endsWith('/m/js/entries/pre.js')) {
            return null;
          }
          return code.replace("import '../../_scss/site.min.scss';\n", '');
        },
      },
      // SVG sprite generation
      createSvgIconsPlugin({
        iconDirs: [resolve(process.cwd(), 'm/i/_svg')],
        symbolId: 'icon-[name]',
        inject: 'body-last',
        customDomId: '__svg__icons__dom__',
      }),
    ],
    
    // SCSS support (built-in to Vite)
    css: {
      preprocessorOptions: {
        scss: {
          includePaths: [resolve(__dirname, 'node_modules')],
          // The starter still uses @import. Silence that deprecation.
          quietDeps: true,
          silenceDeprecations: ['import'],
        },
      },
    },
    
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      sourcemap: true,
      minify: isProd ? 'terser' : false,
      
      rollupOptions: {
        input: {
          pre: resolve(__dirname, 'm/js/entries/pre.js'),
          post: resolve(__dirname, 'm/js/entries/post.js'),
        },
        
        output: {
          // Input keys are "pre" and "post", so this writes m/js/pre.min.js and m/js/post.min.js
          entryFileNames: 'm/js/[name].min.js',
          chunkFileNames: 'm/js/[name].min.js',
          assetFileNames: (assetInfo) => {
            const assetName = assetInfo.names?.[0] ?? assetInfo.name ?? '';
            if (assetName.endsWith('.css')) {
              return 'm/css/site.min[extname]';
            }
            // Keep fonts and images on their source paths (m/f, m/i, m/u).
            // copy-to-dist already publishes those folders.
            const originalFileName = assetInfo.originalFileNames?.[0] ?? assetInfo.originalFileName;
            if (originalFileName) {
              return originalFileName.replaceAll('\\', '/');
            }
            return assetName;
          },
          
          // Prevent vendor chunking and inline helpers
          manualChunks: (id) => {
            // Don't create separate chunks for anything
            return undefined;
          },
          hoistTransitiveImports: false, // Inline helpers into each entry
        },
        
        // Prevent vendor chunking
        preserveEntrySignatures: 'strict',
      },
      
      terserOptions: {
        compress: {
          drop_console: isProd,
        },
      },
      
      chunkSizeWarningLimit: 1000,
      cssCodeSplit: false,
    },
    
    resolve: {
      alias: {
        '@': resolve(__dirname, 'm/js/app'),
        '@scss': resolve(__dirname, 'm/_scss'),
      },
    },
    
    // Development server
    server: {
      port: 3000,
      open: true,
      watch: {
        // Watch for changes in these files
        include: ['**/*.html', 'm/_scss/**/*.scss', 'm/js/**/*.js'],
      },
    },
  };
});

