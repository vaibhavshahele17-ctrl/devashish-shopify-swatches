# Devashish Enterprise - Product Color Swatches

Custom Shopify theme modification for Devashish Enterprise D2C store to add beautiful, customizable color/variant swatches.

## Features

✅ **Two Swatch Styles:**
- Circular Color Swatches (solid color circles)
- Square Image Swatches (product photos)

✅ **Fully Customizable:**
- Switch between styles in Theme Settings
- Adjustable swatch size (30-80px)
- Optional color name labels
- Sold/Sale badges

✅ **Pre-configured Colors:**
- Navy, Teal, Sky Blue, Burgundy, Black, White, Lavender, Pink

## Installation

### Option 1: Direct File Upload (Easiest)

1. **Download this repository** as ZIP
2. **Extract files**
3. Go to **Shopify Admin** → **Online Store** → **Themes** → **Actions** → **Edit Code**
4. Upload files to corresponding folders:
   - `snippets/product-color-swatches.liquid` → **snippets/**
   - `assets/product-swatches.css` → **assets/**
   - `assets/product-swatches.js` → **assets/**
   - Copy settings from `config/settings_schema_addition.json` into your `config/settings_schema.json`

### Option 2: GitHub Integration (Recommended)

1. **Fork this repository**
2. **Connect GitHub to Shopify:**
   - Apps → Search "GitHub" 
   - Install GitHub app
   - Connect this repository
   - Deploy to your theme

### Option 3: Manual Copy-Paste

Follow the detailed instructions in `INSTALLATION.md`

## Configuration

After installation:

1. Go to **Online Store** → **Customize**
2. Click **Theme Settings** (bottom left)
3. Find **"Product Swatches"** section
4. Configure:
   - **Swatch Style:** Choose Circular or Square
   - **Swatch Size:** 30-80px (default 40px)
   - **Show Color Names:** Enable/Disable

## Usage

### For Circular Color Swatches:
- Just add color variants to your products
- Swatches auto-generate based on color names

### For Square Image Swatches:
1. Go to **Products** → Edit product
2. In **Variants** section, click each variant
3. Upload **Variant Image** for each color
4. Save

## Supported Colors

Pre-configured with Devashish Enterprise brand colors:
- Navy (#1a2847)
- Teal (#008080)
- Sky Blue (#87CEEB)
- Burgundy (#800020)
- Black (#000000)
- White (#FFFFFF)
- Lavender (#E6E6FA)
- Pink (#FFC0CB)

## Customization

To add more colors, edit `assets/product-swatches.css`:

```css
.swatch-circular label[data-color="new-color"] { 
  background-color: #HEXCODE; 
}
```

## Support

For issues or questions:
- Email: info@devashishenterprise.in
- Created by: The Fourth Wall Studio

## Version

**v1.0.0** - April 2026

## License

Proprietary - Devashish Enterprise © 2026
