# Squircle Everything

A browser extension that applies squircle (superellipse) corners to all elements on every website using the CSS `corner-shape: superellipse(1.333)` property.

> Friendly note: Squircle Everything is brought to you by the folks at [Screen Studio](https://screen.studio?utm_source=squircle-everything). 💜

## Features

- 🎨 Applies squircle corners to all elements on every visited website
- 🔄 Simple toggle to enable/disable the effect
- 💾 State persists across browser sessions
- 🚀 Built with modern tools: TypeScript, React, and Vite
- 📦 Manifest V3 compliant

## Installation

### Prerequisites

- Node.js 18+ (includes Corepack)
- Yarn (managed via Corepack)

### Development Setup

1. **Clone the repository** (or navigate to the project directory):

   ```bash
   cd squircle-everything
   ```

2. **Enable Corepack** (if not already enabled):

   ```bash
   corepack enable
   ```

3. **Install dependencies**:

   ```bash
   yarn install
   ```

4. **Create extension icons**:

   - Create three PNG icons at sizes 16x16, 48x48, and 128x128 pixels
   - Place them in `public/icons/` as `icon16.png`, `icon48.png`, and `icon128.png`
   - See `public/icons/README.md` for more details

5. **Build the extension**:

   ```bash
   yarn build
   ```

   This creates a `dist/` directory with the compiled extension.

6. **Load the extension in your browser**:

   **Chrome/Edge:**

   - Open `chrome://extensions/` (or `edge://extensions/`)
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `dist/` directory

   **Firefox:**

   - Open `about:debugging`
   - Click "This Firefox"
   - Click "Load Temporary Add-on"
   - Select `dist/manifest.json`

## Development

### Project Structure

```
squircle-everything/
├── src/
│   ├── content/             # Content script (injects CSS)
│   ├── popup/               # React popup UI
│   └── types/               # TypeScript type definitions
├── public/
│   ├── manifest.json        # Extension manifest
│   └── icons/               # Extension icons
├── dist/                    # Build output (generated)
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── package.json
```

### Development Workflow

1. **Watch mode** (rebuilds on file changes):

   ```bash
   yarn dev
   ```

2. **Production build**:

   ```bash
   yarn build
   ```

3. **After making changes**:
   - Rebuild the extension (`yarn build` or `yarn dev`)
   - Reload the extension in your browser:
     - Chrome/Edge: Click the reload icon on the extension card
     - Firefox: Reload the temporary add-on

### Testing

1. Load the extension in your browser (see Installation above)
2. Visit any website to see the squircle effect applied
3. Click the extension icon to open the popup
4. Toggle the checkbox to enable/disable the effect
5. Refresh the page to verify the state persists

## Usage

1. **Enable the extension**: The extension is enabled by default
2. **Toggle the effect**: Click the extension icon in your browser toolbar
3. **Use the checkbox**: Check/uncheck "Enable Squircle" to toggle the effect on all websites
4. **State persistence**: Your preference is saved and will apply to all tabs

## Publishing

### Important Notes

- The CSS property `corner-shape: superellipse(1.333)` is an experimental feature and may not be supported in all browsers
- Test thoroughly before publishing
- Ensure you have proper icons (see `public/icons/README.md`)
- Review each marketplace's policies before submission

### Chrome Web Store

1. **Prepare your extension**:

   ```bash
   yarn build
   cd dist
   zip -r ../squircle-everything.zip .
   cd ..
   ```

2. **Create a developer account**:

   - Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/developer/dashboard)
   - Pay the one-time $5 registration fee
   - Complete your developer profile

3. **Upload your extension**:

   - Click "New Item"
   - Upload `squircle-everything.zip`
   - Fill in the required information:
     - **Name**: Squircle Everything
     - **Description**: Detailed description of what the extension does
     - **Category**: Choose appropriate category (e.g., "Productivity" or "Accessibility")
     - **Screenshots**: Take screenshots showing before/after
     - **Privacy practices**: Declare what data you collect (this extension only uses local storage)

4. **Required assets**:

   - Detailed description (at least 132 characters)
   - At least one screenshot (1280x800 or 640x400)
   - Small promotional tile (440x280)
   - Large promotional tile (920x680) - optional but recommended
   - Icon (128x128) - already included

5. **Privacy policy** (if needed):

   - This extension only uses `chrome.storage.sync` for user preferences
   - No data is collected or transmitted
   - You may need a simple privacy policy page

6. **Submit for review**:
   - Review all information
   - Click "Submit for review"
   - Review typically takes 1-3 business days

**Resources:**

- [Chrome Web Store Developer Documentation](https://developer.chrome.com/docs/webstore/)
- [Chrome Web Store Program Policies](https://developer.chrome.com/docs/webstore/program-policies/)

### Firefox Add-ons (AMO)

1. **Prepare your extension**:

   ```bash
   yarn build
   cd dist
   zip -r ../squircle-everything-firefox.zip .
   cd ..
   ```

2. **Create a developer account**:

   - Go to [Firefox Add-on Developer Hub](https://addons.mozilla.org/developers/)
   - Sign in with Firefox Account
   - Verify your email address

3. **Submit your extension**:

   - Click "Submit a New Add-on"
   - Choose "On this site" (for public listing)
   - Upload `squircle-everything-firefox.zip`
   - Fill in the required information:
     - **Name**: Squircle Everything
     - **Summary**: Brief description (max 250 characters)
     - **Description**: Detailed description
     - **Categories**: Select appropriate categories
     - **Tags**: Add relevant tags

4. **Required assets**:

   - Icon (48x48 or larger)
   - Screenshots (at least one, recommended: 1280x720 or 720x1280)
   - Detailed description

5. **Privacy and permissions**:

   - Firefox may require additional manifest fields
   - Review the [Firefox Add-on Policies](https://extensionworkshop.com/documentation/publish/add-on-policies/)

6. **Submit for review**:
   - Review takes 1-7 days for automated review
   - Manual review may take longer

**Resources:**

- [Firefox Extension Workshop](https://extensionworkshop.com/)
- [Publishing Your Extension](https://extensionworkshop.com/documentation/publish/)

### Microsoft Edge Add-ons

1. **Prepare your extension**:

   ```bash
   yarn build
   cd dist
   zip -r ../squircle-everything-edge.zip .
   cd ..
   ```

2. **Create a developer account**:

   - Go to [Partner Center](https://partner.microsoft.com/dashboard)
   - Sign in with Microsoft account
   - Complete registration (free)

3. **Submit your extension**:

   - Navigate to "Apps and games" > "Extensions"
   - Click "Create new extension"
   - Upload `squircle-everything-edge.zip`
   - Fill in the required information:
     - **Name**: Squircle Everything
     - **Description**: Detailed description
     - **Category**: Select appropriate category
     - **Screenshots**: At least one screenshot

4. **Required assets**:

   - Icon (128x128)
   - Screenshots (at least one)
   - Detailed description

5. **Submit for certification**:
   - Review all information
   - Submit for certification
   - Certification typically takes 1-7 business days

**Resources:**

- [Microsoft Edge Add-ons Documentation](https://docs.microsoft.com/microsoft-edge/extensions-chromium/)
- [Publishing Extensions](https://docs.microsoft.com/microsoft-edge/extensions-chromium/publish/)

## Browser Compatibility

- **Chrome**: 88+ (Manifest V3 support)
- **Edge**: 88+ (Chromium-based)
- **Firefox**: 109+ (Manifest V3 support)
- **Opera**: 74+ (Chromium-based)

**Note**: The `corner-shape` CSS property is experimental. Browser support may vary. The extension will inject the CSS regardless, but visual effects depend on browser support.

## Technical Details

### Architecture

- **Manifest V3**: Lightweight, content-script-first design (no background service worker)
- **Content Scripts**: Injects CSS into all web pages
- **Storage**: Uses `chrome.storage.sync` for cross-device synchronization
- **Storage Events**: Tabs listen for `chrome.storage.onChanged` to stay in sync without extra permissions

### CSS Injection

The extension injects the following CSS into every page:

```css
* {
  corner-shape: superellipse(1.333);
}
```

This applies to all elements (`*` selector). The `1.333` value creates a squircle shape (between a circle and a square).

## Troubleshooting

### Extension not working

1. **Check if extension is enabled**: Look for the extension icon in your browser toolbar
2. **Reload the extension**: Go to `chrome://extensions/` and click reload
3. **Check browser console**: Open DevTools (F12) and check for errors
4. **Verify build**: Ensure `yarn build` completed successfully

### CSS not applying

1. **Check browser support**: The `corner-shape` property may not be supported in your browser
2. **Inspect element**: Use DevTools to verify the CSS is injected
3. **Check toggle state**: Ensure the extension is enabled in the popup

### Build errors

1. **Clear node_modules**: `rm -rf node_modules yarn.lock && yarn install`
2. **Check Node version**: Ensure you're using Node.js 18+
3. **Verify dependencies**: Run `yarn install` again

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI built with [React](https://react.dev/)
- TypeScript for type safety
