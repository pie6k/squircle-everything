# Extension Icons

This directory should contain the following icon files:
- `icon16.png` - 16x16 pixels
- `icon48.png` - 48x48 pixels  
- `icon128.png` - 128x128 pixels

## Creating Icons

You can create icons using any image editing software. The icons should represent the "Squircle Everything" extension theme.

### Quick Option: Use Online Tools
1. Create a simple squircle/circle design in a tool like:
   - [Figma](https://figma.com)
   - [Canva](https://canva.com)
   - [GIMP](https://www.gimp.org/)
   - [Photoshop](https://www.adobe.com/products/photoshop.html)

2. Export at the three required sizes: 16x16, 48x48, and 128x128 pixels

3. Save as PNG files with the names `icon16.png`, `icon48.png`, and `icon128.png`

### Using the Generate Script

Alternatively, you can run the icon generation script:

```bash
yarn generate-icons
```

This will create simple placeholder icons with a squircle design.

## Icon Requirements for Publishing

- **Chrome Web Store**: Requires 16x16, 48x48, and 128x128 PNG icons
- **Firefox Add-ons**: Requires 48x48 and 96x96 PNG icons (we can use 48x48 and scale 128x128)
- **Edge Add-ons**: Same as Chrome (16x16, 48x48, 128x128)

Make sure your icons are:
- Clear and recognizable at small sizes
- Not using copyrighted material
- Appropriate for all audiences

