# OVERWORK® Brand Portal — Setup & Deployment Guide

This guide walks you through setting up and deploying the OVERWORK® Brand Portal to GitHub and other hosting platforms.

## Table of Contents

1. [Initial Setup](#initial-setup)
2. [Local Development](#local-development)
3. [GitHub Repository Setup](#github-repository-setup)
4. [GitHub Pages Deployment](#github-pages-deployment)
5. [Alternative Hosting Options](#alternative-hosting-options)
6. [Custom Domain Setup](#custom-domain-setup)
7. [Maintenance & Updates](#maintenance--updates)

## Initial Setup

### Prerequisites

- Git installed on your computer
- GitHub account (for GitHub hosting)
- Text editor (VS Code, Sublime, etc.)
- Web browser (Chrome, Firefox, Safari, or Edge)

### Clone or Download

**Option 1: Clone via Git**

```bash
git clone https://github.com/overwork-brand/portal.git
cd portal
```

**Option 2: Download ZIP**

1. Click the green "Code" button on GitHub
2. Select "Download ZIP"
3. Extract the ZIP file to your desired location

## Local Development

### Running Locally

**Using Python (recommended):**

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js:**

```bash
# Install http-server globally (one time)
npm install -g http-server

# Run the server
http-server
```

**Using npm (if installed):**

```bash
npm start
```

Then open your browser to `http://localhost:8000`

### Making Changes

1. Edit files in your text editor
2. Save changes
3. Refresh your browser to see updates (no build process needed!)
4. Test in multiple browsers before committing

### Testing Checklist

Before pushing changes to GitHub:

- [ ] Test in Chrome, Firefox, Safari, and Edge
- [ ] Test on mobile devices or use browser dev tools
- [ ] Verify all interactive features work
- [ ] Check for console errors (F12 → Console tab)
- [ ] Ensure responsive design looks good
- [ ] Test copy-to-clipboard functionality
- [ ] Verify all links work correctly

## GitHub Repository Setup

### Create a New Repository

1. Go to [GitHub.com](https://github.com)
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name it `overwork-brand-portal` (or your preferred name)
5. Add description: "Complete brand identity, design system, and social media management tools for OVERWORK®"
6. Choose "Public" for visibility
7. Do NOT initialize with README (we have one)
8. Click "Create repository"

### Push to GitHub

```bash
# Navigate to your project directory
cd overwork-brand-portal

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: OVERWORK® Brand Portal v1.0.0"

# Add remote repository
git remote add origin https://github.com/YOUR-USERNAME/overwork-brand-portal.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Verify Upload

1. Go to your GitHub repository
2. Verify all files are present
3. Check that the README displays correctly

## GitHub Pages Deployment

### Automatic Deployment (Recommended)

The repository includes a GitHub Actions workflow that automatically deploys to GitHub Pages.

**To enable:**

1. Go to your repository settings
2. Navigate to "Pages" in the left sidebar
3. Under "Build and deployment", select "GitHub Actions"
4. The workflow will automatically run on every push to `main`

**Your site will be live at:**
```
https://YOUR-USERNAME.github.io/overwork-brand-portal/
```

### Manual GitHub Pages Setup

If automatic deployment doesn't work:

1. Go to repository Settings
2. Navigate to "Pages"
3. Under "Source", select "Deploy from a branch"
4. Select "main" branch and "/ (root)" folder
5. Click "Save"

GitHub will build and deploy your site automatically.

### Verify Deployment

1. Go to Settings → Pages
2. Look for the deployment URL
3. Click the link to verify your site is live
4. Check that all pages and features work correctly

## Alternative Hosting Options

### Netlify

**Automatic Deployment:**

1. Go to [Netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub account
4. Select your repository
5. Click "Deploy site"

**Manual Upload:**

1. Drag and drop your project folder into Netlify
2. Your site will be live immediately

### Vercel

1. Go to [Vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Click "Deploy"

### AWS S3 + CloudFront

1. Create an S3 bucket
2. Upload all files to the bucket
3. Enable "Static website hosting"
4. Set index.html as the index document
5. (Optional) Set up CloudFront for CDN

### Traditional Web Hosting

For FTP-based hosting:

1. Connect via FTP client (FileZilla, Cyberduck)
2. Upload all files to the `public_html` directory
3. Verify the site is accessible via your domain

## Custom Domain Setup

### Point Domain to GitHub Pages

1. Go to your domain registrar (GoDaddy, Namecheap, etc.)
2. Find DNS settings
3. Add these A records:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

4. Add CNAME record:
```
www → YOUR-USERNAME.github.io
```

5. In your GitHub repository:
   - Go to Settings → Pages
   - Under "Custom domain", enter your domain
   - Click "Save"

### Verify Custom Domain

1. Wait 5-10 minutes for DNS propagation
2. Visit your custom domain
3. Verify the site loads correctly
4. Check that HTTPS is enabled (GitHub provides free SSL)

## Maintenance & Updates

### Making Updates

```bash
# Make changes to files
# Test locally

# Commit changes
git add .
git commit -m "Description of changes"

# Push to GitHub
git push origin main

# Deployment happens automatically!
```

### Updating Content

To update brand content:

1. Edit `index.html` directly
2. Update colors in `css/styles.css` if needed
3. Add new functions to `js/main.js` if needed
4. Test thoroughly
5. Commit and push

### Version Management

Update the version in:
- `package.json` (version field)
- `README.md` (Changelog section)
- Commit message (e.g., "v1.1.0: Add feature X")

### Backup & Recovery

```bash
# Create a backup branch
git checkout -b backup-$(date +%Y%m%d)
git push origin backup-$(date +%Y%m%d)

# To restore from backup
git checkout backup-YYYYMMDD
git push origin main --force
```

## Troubleshooting

### Site Not Showing Up

**GitHub Pages:**
- Wait 5-10 minutes after first push
- Check Settings → Pages for deployment status
- Verify branch is set to "main"

**Custom Domain:**
- Wait 24 hours for DNS propagation
- Check DNS settings are correct
- Clear browser cache (Ctrl+Shift+Delete)

### Changes Not Appearing

- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Clear browser cache
- Check that files were pushed to GitHub
- Verify deployment completed (check Actions tab)

### Performance Issues

- Optimize images before uploading
- Minimize CSS/JS (optional, not critical for this project)
- Use a CDN like Cloudflare for faster delivery

### HTTPS Not Working

- GitHub Pages provides free HTTPS automatically
- Wait a few minutes after custom domain setup
- Check that domain is correctly configured in Settings → Pages

## Support

For issues or questions:

- Check the [README.md](README.md)
- Review [CONTRIBUTING.md](CONTRIBUTING.md)
- Open an issue on GitHub
- Contact the OVERWORK® team

---

**OVERWORK® — Do the work. Look effortless.**

*Last updated: May 9, 2025*
