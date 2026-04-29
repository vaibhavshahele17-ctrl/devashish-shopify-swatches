# GitHub Setup Instructions

## Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **"New Repository"** (green button)
3. **Repository name:** `devashish-shopify-swatches`
4. **Description:** `Custom color swatches for Devashish Enterprise Shopify store`
5. **Visibility:** Private (recommended) or Public
6. **Don't** check "Initialize with README" (we already have one)
7. Click **"Create repository"**

## Step 2: Push Code to GitHub

Open terminal and run:

```bash
cd /path/to/devashish-shopify-swatches
git remote add origin https://github.com/YOUR_USERNAME/devashish-shopify-swatches.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 3: Connect to Shopify

### Option A: Via Shopify GitHub App

1. In Shopify Admin → **Apps**
2. Search "GitHub"
3. Install official GitHub integration
4. Click **"Connect GitHub"**
5. Authorize Shopify to access your GitHub
6. Select repository: `devashish-shopify-swatches`
7. Choose branch: `main`
8. Click **"Deploy"**

### Option B: Manual Download & Upload

1. On GitHub, click **"Code"** → **"Download ZIP"**
2. Extract ZIP file
3. Follow **QUICK_START.md** instructions
4. Upload files manually to Shopify theme

## Step 4: Make Changes (Future Updates)

When you want to update the swatches:

1. Edit files locally or on GitHub
2. Commit changes:
   ```bash
   git add .
   git commit -m "Update: Description of changes"
   git push
   ```
3. If using Shopify GitHub app, changes sync automatically
4. Otherwise, download new ZIP and re-upload

## Repository Structure

```
devashish-shopify-swatches/
├── README.md                           # Main documentation
├── QUICK_START.md                      # 5-minute setup guide
├── GITHUB_SETUP.md                     # This file
├── snippets/
│   └── product-color-swatches.liquid   # Main swatch template
├── assets/
│   ├── product-swatches.css            # Styles
│   └── product-swatches.js             # Functionality
├── config/
│   └── settings_schema_addition.json   # Theme settings
└── docs/
    └── INSTALLATION.md                 # Detailed instructions
```

## Collaboration

To invite team members:

1. On GitHub repository page
2. Click **"Settings"** tab
3. Click **"Collaborators"** 
4. Click **"Add people"**
5. Enter their GitHub username or email
6. They'll receive invitation

## Backup

GitHub automatically backs up your code. To download backup:

1. Go to repository on GitHub
2. Click **"Code"** → **"Download ZIP"**
3. Save locally

---

**Need help?** Email: vaibhav@thefourthwall.studio
