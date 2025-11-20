# श्री बिहारी जी मंदिर - Bari Mahatain

A beautiful static website for Shri Bihari Ji Temple in Bari Mahatain village.

## Features

- 🏛️ Homepage with Bihari Ji image and temple background
- 📜 Temple History (200+ years)
- 🎉 Annual Events (Maha Yagya, Bhagwat Katha, Raas Leela)
- 👥 Temple Sevak (Committee Members)
- 💚 Donate Section

## How to Host on GitHub Pages (Free)

### Step 1: Create a GitHub Account
1. Go to [github.com](https://github.com)
2. Sign up for a free account if you don't have one

### Step 2: Create a New Repository
1. Click the "+" icon in the top right corner
2. Select "New repository"
3. Name it: `BariKeBihariJi` (or any name you prefer)
4. Make it **Public** (required for free GitHub Pages)
5. Check "Add a README file" (optional)
6. Click "Create repository"

### Step 3: Upload Your Files
You have two options:

#### Option A: Using GitHub Web Interface
1. Go to your repository page
2. Click "Add file" → "Upload files"
3. Drag and drop all your files:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
   - `images/` folder (with all images)
4. Click "Commit changes"

#### Option B: Using Git Command Line (Recommended)
1. Open Git Bash or Terminal in your project folder
2. Run these commands:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit - Temple website"

# Add your GitHub repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/BariKeBihariJi.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Select "main" branch and "/ (root)" folder
6. Click "Save"

### Step 5: Access Your Website
1. Wait 1-2 minutes for GitHub to build your site
2. Your website will be available at:
   `https://YOUR_USERNAME.github.io/BariKeBihariJi/`

## Adding Images

### Step 1: Create Images Folder
Create a folder named `images` in your project directory.

### Step 2: Add Your Images
Place these images in the `images` folder:
- `temple-exterior.jpg` - Main temple photo
- `bihari-ji-altar.jpg` - Bihari Ji deity photo
- `yagya-event.jpg` - Maha Yagya event photo
- `bhagwat-event.jpg` - Bhagwat Katha event photo
- `raas-leela-event.jpg` - Raas Leela event photo

### Step 3: Image Requirements
- **Format**: JPG or PNG
- **Size**: Recommended 1200px width for best quality
- **File size**: Keep under 1MB per image for faster loading

### Step 4: Update Image Paths
The HTML already references these images. Just make sure:
- Images are in the `images/` folder
- File names match exactly (case-sensitive)

## Customization

### Update Contact Information
Edit the donate section in `index.html`:
- Replace `[फोन नंबर जोड़ें]` with actual phone number
- Replace `[ईमेल जोड़ें]` with actual email
- Replace `[बैंक विवरण जोड़ें]` with bank account details

### Update Committee Members
Edit the Temple Sevak section in `index.html`:
- Replace placeholder names with actual member names
- Update roles if needed

### Update Event Dates
Edit the Annual Events section in `index.html`:
- Update dates for each event
- Add priest names
- Update event descriptions

## File Structure

```
BariKeBihariJi/
│
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # JavaScript for interactivity
├── README.md           # This file
│
└── images/             # Image folder
    ├── temple-exterior.jpg
    ├── bihari-ji-altar.jpg
    ├── yagya-event.jpg
    ├── bhagwat-event.jpg
    └── raas-leela-event.jpg
```

## Tips

1. **Test Locally First**: Open `index.html` in a web browser to test before uploading
2. **Image Optimization**: Compress images before uploading to reduce load time
3. **Regular Updates**: Update content regularly and push changes to GitHub
4. **Custom Domain**: You can add a custom domain later in GitHub Pages settings

## Support

For issues or questions about GitHub Pages:
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Community Forum](https://github.community/)

---

**Note**: Make sure all images are properly uploaded to the `images/` folder for the website to display correctly.

