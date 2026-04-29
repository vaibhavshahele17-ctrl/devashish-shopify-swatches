# Installation Guide - Product Color Swatches

Complete step-by-step instructions for installing the custom color swatch system on your Devashish Enterprise Shopify store.

## Prerequisites

- Access to Shopify Admin
- Basic familiarity with Shopify Theme Editor
- Product variants already created with "Color" option

---

## Method 1: Direct File Upload (Recommended)

### Step 1: Download Files

Download all files from this repository:
- `snippets/product-color-swatches.liquid`
- `assets/product-swatches.css`
- `assets/product-swatches.js`
- `config/settings_schema_addition.json`

### Step 2: Access Theme Editor

1. Log in to **Shopify Admin**
2. Go to **Online Store** → **Themes**
3. Find your active theme
4. Click **Actions** → **Edit code**

### Step 3: Upload Snippet File

1. In the left sidebar, find **Snippets** folder
2. Click **Add a new snippet**
3. Name it: `product-color-swatches`
4. Copy content from `snippets/product-color-swatches.liquid`
5. Paste into the editor
6. Click **Save**

### Step 4: Upload CSS File

1. In the left sidebar, find **Assets** folder
2. Click **Add a new asset**
3. Select **Create a blank file**
4. Name it: `product-swatches.css`
5. Copy content from `assets/product-swatches.css`
6. Paste into the editor
7. Click **Save**

### Step 5: Upload JavaScript File

1. Still in **Assets** folder
2. Click **Add a new asset**
3. Select **Create a blank file**
4. Name it: `product-swatches.js`
5. Copy content from `assets/product-swatches.js`
6. Paste into the editor
7. Click **Save**

### Step 6: Add Theme Settings

1. In left sidebar, find **Config** folder
2. Open `settings_schema.json`
3. **IMPORTANT:** This file contains an array `[ ... ]`
4. Find the **second-to-last closing bracket** `}`
5. Add a **comma** `,` after it
6. Copy ENTIRE content from `config/settings_schema_addition.json`
7. Paste BEFORE the final `]`
8. Click **Save**

**Example:**
```json
[
  {
    "name": "Existing Settings",
    "settings": [...]
  },  ← ADD COMMA HERE
  {
    "name": "Product Swatches",
    "settings": [...]
  }  ← PASTE HERE (before final ])
]
```

### Step 7: Add to Product Template

1. Find your product template file:
   - Common locations:
     - `sections/main-product.liquid`
     - `sections/product-template.liquid`
     - `templates/product.liquid`

2. Find where you want swatches to appear (usually after product title or before add-to-cart button)

3. Add these THREE lines:

```liquid
<!-- Include CSS -->
{{ 'product-swatches.css' | asset_url | stylesheet_tag }}

<!-- Include JavaScript -->
{{ 'product-swatches.js' | asset_url | script_tag }}

<!-- Render Swatches -->
{% render 'product-color-swatches' %}
```

4. Click **Save**

### Step 8: Configure Settings

1. Go to **Online Store** → **Customize**
2. Click **Theme Settings** (bottom left)
3. Scroll down to find **"Product Swatches"**
4. Configure:
   - **Swatch Style:** Choose Circular or Square
   - **Swatch Size:** 40px (default) or adjust
   - **Show Color Names:** Enable/Disable
5. Click **Save**

---

## Method 2: GitHub Integration

### Prerequisites
- GitHub account
- Shopify GitHub app installed

### Steps

1. **Fork this repository** to your GitHub account

2. **Install Shopify GitHub App:**
   - In Shopify Admin, go to **Apps**
   - Search for "GitHub"
   - Install the official GitHub integration

3. **Connect Repository:**
   - In Shopify, go to **Online Store** → **Themes**
   - Click **Add theme** → **Connect from GitHub**
   - Select your forked repository
   - Choose branch (usually `main` or `master`)

4. **Deploy:**
   - GitHub will automatically sync files to your theme
   - Publish the theme when ready

5. **Configure Settings** (same as Method 1, Step 8)

---

## Post-Installation Setup

### 1. Add Color Variants to Products

For EACH product that should have color swatches:

1. Go to **Products** → Select product
2. Scroll to **Variants** section
3. Click **Add option** if not already present
4. **Option name:** `Color` (case-sensitive!)
5. **Option values:** Add each color
   - Navy
   - Teal
   - Sky Blue
   - Burgundy
   - Black
   - White
   - Lavender
   - Pink
6. Click **Save**

### 2. Upload Variant Images (For Square Style Only)

If using **Square Image Swatches**:

1. In the product editor, find each variant
2. Click the variant row
3. Click **Add image** under variant
4. Upload product photo in that color
5. Repeat for all variants
6. Click **Save**

---

## Verification

### Test Your Installation:

1. **View a Product Page:**
   - Go to your store
   - Navigate to a product with color variants
   - You should see color swatches

2. **Test Functionality:**
   - Click different swatches
   - Price should update
   - Product image should change (if variant images uploaded)
   - Add to cart should work

3. **Test Theme Settings:**
   - Change swatch style (Circular ↔ Square)
   - Adjust swatch size
   - Toggle color name labels
   - Changes should appear immediately in Theme Customizer

---

## Troubleshooting

### Swatches Not Appearing

**Check:**
- Product has "Color" option (exact name)
- Snippet is properly included in product template
- CSS and JS files are loaded (check browser console)

### Swatches Don't Update Product

**Check:**
- JavaScript console for errors
- Variant selector exists on page
- Theme doesn't have conflicting variant scripts

### Colors Not Showing (Circular Style)

**Check:**
- Color names match exactly: "Navy", "Teal", etc.
- CSS file loaded properly
- Check browser inspector for `data-color` attribute

### Images Not Showing (Square Style)

**Check:**
- Variant images uploaded for each variant
- Swatch style set to "square" in theme settings
- Variant has `featured_image` in Shopify

---

## Adding New Colors

To add custom colors not in the default list:

1. Open `assets/product-swatches.css`
2. Find the **COLOR BACKGROUNDS** section
3. Add new rule:

```css
.swatch-circular .swatch-label-item[data-color="your-color-name"] { 
  background-color: #HEXCODE; 
}
```

4. Replace `your-color-name` with lowercase, hyphenated name
5. Replace `#HEXCODE` with actual hex color
6. Save file

---

## Uninstallation

To remove the swatches:

1. Open product template
2. Remove the three lines you added:
   ```liquid
   {{ 'product-swatches.css' | asset_url | stylesheet_tag }}
   {{ 'product-swatches.js' | asset_url | script_tag }}
   {% render 'product-color-swatches' %}
   ```
3. (Optional) Delete files:
   - `snippets/product-color-swatches.liquid`
   - `assets/product-swatches.css`
   - `assets/product-swatches.js`
4. (Optional) Remove settings from `config/settings_schema.json`

---

## Support

Need help? Contact:
- **Email:** info@devashishenterprise.in
- **Developer:** The Fourth Wall Studio

---

## Next Steps

After installation:
- [Configuration Guide](CONFIGURATION.md)
- [Customization Guide](CUSTOMIZATION.md)
- [FAQ](FAQ.md)

