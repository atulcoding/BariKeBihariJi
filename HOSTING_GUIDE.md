# Quick Start Guide - Hosting on GitHub Pages

## 📋 Prerequisites
- A GitHub account (free)
- Your website files ready
- Images ready to upload

## 🚀 Step-by-Step Instructions

### Step 1: Prepare Your Images
1. Save your images with these exact names:
   - `temple-exterior.jpg` (temple photo)
   - `bihari-ji-altar.jpg` (Bihari Ji deity photo)
   - `yagya-event.jpg` (Maha Yagya photo)
   - `bhagwat-event.jpg` (Bhagwat photo)
   - `raas-leela-event.jpg` (Raas Leela photo)

2. Place all images in the `images/` folder

### Step 2: Create GitHub Repository

#### Method 1: Using GitHub Website (Easiest)
1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Repository name: `BariKeBihariJi`
4. Description: "Shri Bihari Ji Temple Website"
5. Make it **Public** ✅ (required for free hosting)
6. **DO NOT** check "Initialize with README" (we already have files)
7. Click **"Create repository"**

### Step 3: Upload Files to GitHub

#### Option A: Drag and Drop (Simplest)
1. On your new repository page, click **"Add file"** → **"Upload files"**
2. Drag your entire project folder OR select these files:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
   - `HOSTING_GUIDE.md`
   - `images/` folder (with all 5 images inside)
3. Scroll down and click **"Commit changes"**
4. Write a message: "Initial website upload"
5. Click **"Commit changes"**

#### Option B: Using Git (For Advanced Users)
Open Git Bash or Terminal in your project folder:

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Temple website"

# Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/BariKeBihariJi.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **"Settings"** (top menu)
3. Click **"Pages"** (left sidebar)
4. Under **"Source"**:
   - Select: **"Deploy from a branch"**
   - Branch: **"main"**
   - Folder: **"/ (root)"**
5. Click **"Save"**

### Step 5: Access Your Website
1. Wait 1-2 minutes for GitHub to build your site
2. Go back to **Settings** → **Pages**
3. You'll see your website URL:
   ```
   https://YOUR_USERNAME.github.io/BariKeBihariJi/
   ```
4. Click the link to view your live website!

## ✅ Verification Checklist

- [ ] All files uploaded to GitHub
- [ ] Images folder contains all 5 images
- [ ] GitHub Pages enabled in Settings
- [ ] Website URL is accessible
- [ ] All images display correctly
- [ ] Navigation works on all pages

## 🔄 Updating Your Website

### To Update Content:
1. Edit files locally (on your computer)
2. Go to your GitHub repository
3. Click on the file you want to update
4. Click the **pencil icon** (✏️) to edit
5. Make your changes
6. Scroll down → **"Commit changes"**

### To Update Images:
1. Go to `images/` folder in your repository
2. Click **"Add file"** → **"Upload files"**
3. Upload new image (with same name to replace, or new name)
4. **"Commit changes"**

## 🎨 Customization Tips

### Update Contact Info:
1. Open `index.html`
2. Find the donate section (search for "दान करें")
3. Replace placeholder text:
   - `[फोन नंबर जोड़ें]` → Your phone number
   - `[ईमेल जोड़ें]` → Your email
   - `[बैंक विवरण जोड़ें]` → Bank details

### Update Committee Members:
1. Open `index.html`
2. Find "Temple Sevak" section
3. Replace "President", "Secretary", etc. with actual names

### Update Event Dates:
1. Open `index.html`
2. Find "Annual Events" section
3. Update dates and priest names

## 🆘 Troubleshooting

**Problem**: Images not showing
- **Solution**: Check image file names match exactly (case-sensitive)
- Make sure images are in `images/` folder
- Check image file extensions (.jpg, not .JPG)

**Problem**: Website not loading
- **Solution**: Wait 2-3 minutes after enabling Pages
- Check repository is Public (not Private)
- Verify all files are committed

**Problem**: Changes not appearing
- **Solution**: Hard refresh browser (Ctrl+F5 or Cmd+Shift+R)
- Wait 1-2 minutes for GitHub to rebuild

## 📱 Mobile Responsive
The website is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🔗 Share Your Website
Once live, share your website URL:
```
https://YOUR_USERNAME.github.io/BariKeBihariJi/
```

---

**Need Help?** Check GitHub's official documentation:
- [GitHub Pages Guide](https://pages.github.com/)
- [GitHub Help](https://help.github.com/)

