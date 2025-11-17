import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, existsSync, readFileSync, writeFileSync, rmSync } from 'fs';

// Plugin to copy manifest and icons to dist
const copyManifestPlugin = () => {
  return {
    name: 'copy-manifest',
    closeBundle() {
      const distPath = resolve(__dirname, 'dist');
      const publicPath = resolve(__dirname, 'public');
      
      // Ensure dist directory exists
      mkdirSync(distPath, { recursive: true });
      mkdirSync(resolve(distPath, 'icons'), { recursive: true });
      
      // Copy manifest.json
      copyFileSync(
        resolve(publicPath, 'manifest.json'),
        resolve(distPath, 'manifest.json')
      );
      
      // Copy icons
      const iconSizes = [16, 48, 128];
      iconSizes.forEach(size => {
        const iconPath = resolve(publicPath, 'icons', `icon${size}.png`);
        const distIconPath = resolve(distPath, 'icons', `icon${size}.png`);
        try {
          copyFileSync(iconPath, distIconPath);
        } catch (err) {
          console.warn(`Warning: Could not copy icon${size}.png`);
        }
      });
      
      // Move popup.html to root if it's in a subdirectory and fix paths
      const popupInSubdir = resolve(distPath, 'src', 'popup', 'popup.html');
      const popupAtRoot = resolve(distPath, 'popup.html');
      if (existsSync(popupInSubdir)) {
        // Read the file and fix the script path to be relative
        let htmlContent = readFileSync(popupInSubdir, 'utf-8');
        // Replace paths with relative paths (handle both absolute and relative from subdirectory)
        htmlContent = htmlContent.replace(/src="(\.\.\/)+popup\.js"/g, 'src="./popup.js"');
        htmlContent = htmlContent.replace(/src="\/popup\.js"/g, 'src="./popup.js"');
        htmlContent = htmlContent.replace(/src="(\.\.\/)+chunks\//g, 'src="./chunks/');
        htmlContent = htmlContent.replace(/src="\/chunks\//g, 'src="./chunks/');
        htmlContent = htmlContent.replace(/href="(\.\.\/)+assets\//g, 'href="./assets/');
        htmlContent = htmlContent.replace(/href="\/assets\//g, 'href="./assets/');
        writeFileSync(popupAtRoot, htmlContent);
        // Clean up the subdirectory
        try {
          rmSync(resolve(distPath, 'src'), { recursive: true, force: true });
        } catch (err) {
          // Ignore errors
        }
      }
    }
  };
};

export default defineConfig({
  plugins: [react(), copyManifestPlugin()],
  base: './', // Use relative paths for browser extension
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        content: resolve(__dirname, 'src/content/content-script.ts'),
        popup: resolve(__dirname, 'src/popup/popup.html'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          // Keep popup.html at root, other assets in assets folder
          if (assetInfo.name === 'popup.html') {
            return 'popup.html';
          }
          return 'assets/[name]-[hash].[ext]';
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});

