# Quick Start Guide - 5 Minutes Setup

Get color swatches working on your Shopify store in 5 minutes.

## What You Need

- Shopify Admin access
- Products with "Color" variants already created

---

## 3 Simple Steps

### 1️⃣ Upload Files (2 minutes)

**Go to:** Shopify Admin → Online Store → Themes → Actions → Edit Code

**Upload these 3 files:**

1. **Snippets folder** → Add new snippet → Name: `product-color-swatches`
   - Copy content from `snippets/product-color-swatches.liquid`

2. **Assets folder** → Add new asset → Name: `product-swatches.css`
   - Copy content from `assets/product-swatches.css`

3. **Assets folder** → Add new asset → Name: `product-swatches.js`
   - Copy content from `assets/product-swatches.js`

### 2️⃣ Add to Product Page (1 minute)

**Open:** `sections/main-product.liquid` (or `sections/product-template.liquid`)

**Find:** Where product title or price is displayed

**Add these 3 lines:**

```liquid
{{ 'product-swatches.css' | asset_url | stylesheet_tag }}
{{ 'product-swatches.js' | asset_url | script_tag }}
{% render 'product-color-swatches' %}
```

**Save!**

### 3️⃣ Add Settings (2 minutes)

**Open:** `config/settings_schema.json`

**Find:** The second-to-last `}` in the file

**Add a comma:** `,` after that `}`

**Copy & Paste:** Entire content from `config/settings_schema_addition.json`

**Paste BEFORE:** The final `]`

**Save!**

---

## Done! ✅

Your swatches are now live!

Visit any product page with color variants to see them.

---

## Configure (Optional)

**Go to:** Online Store → Customize → Theme Settings → Product Swatches

**Change:**
- Swatch Style (Circular / Square)
- Swatch Size
- Show/Hide Color Names

---

## Need Help?

📧 info@devashishenterprise.in

**Full docs:** See `docs/INSTALLATION.md`
