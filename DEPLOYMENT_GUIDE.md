# 🚀 Deploy Your Portfolio to Netlify

Your portfolio is ready to deploy! Follow these simple steps:

## Option 1: Deploy via GitHub (Recommended - Auto-updates)

### Step 1: Push to GitHub
```powershell
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial portfolio commit"

# Create a new repository on GitHub.com, then:
git remote add origin https://github.com/YOUR_USERNAME/my-portfolio.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Netlify
1. Go to [https://www.netlify.com/](https://www.netlify.com/)
2. Click **"Sign up"** (use GitHub account for easy setup)
3. Click **"Add new site"** → **"Import an existing project"**
4. Choose **"GitHub"** and authorize Netlify
5. Select your **"my-portfolio"** repository
6. Netlify will auto-detect settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Click **"Deploy site"**

✅ Done! Your site will be live at `https://random-name.netlify.app`

### Step 3: Custom Domain (Optional)
- In Netlify dashboard → **"Domain settings"**
- Click **"Add custom domain"**
- Follow instructions to connect your domain

---

## Option 2: Deploy via Netlify CLI (Quick)

```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Build your site
npm run build

# Deploy
netlify deploy --prod
```

Follow the prompts, and your site will be live!

---

## Option 3: Drag & Drop Deploy (Fastest)

1. **Build your site:**
   ```powershell
   npm run build
   ```

2. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)

3. **Drag the `dist` folder** from your project onto the page

4. ✅ Instant deployment!

---

## 🎯 What's Included:

✅ **netlify.toml** - Configuration file for deployment  
✅ **Optimized build** - Production-ready bundle  
✅ **SPA routing** - All routes work correctly  
✅ **Fast CDN** - Served from edge locations worldwide  

---

## 📝 Environment Variables (for EmailJS)

Your EmailJS credentials are already in the code, so no environment variables needed!

---

## 🔥 Post-Deployment Checklist:

- [ ] Site is live and accessible
- [ ] All sections load correctly
- [ ] 3D animations work
- [ ] Contact form sends emails
- [ ] Dark mode toggle works
- [ ] Mobile responsive
- [ ] Custom domain connected (optional)

---

## 🚨 Troubleshooting:

**Build fails?**
- Make sure all dependencies are in `package.json`
- Run `npm install` locally first

**3D animations not working?**
- Check browser console for errors
- Three.js works on all modern browsers

**Contact form not sending?**
- Verify EmailJS credentials in `src/App.jsx`
- Check EmailJS dashboard for quota

---

## 📊 Your Site Stats:
- Build time: ~30-60 seconds
- Deploy time: ~10 seconds
- Free tier: Unlimited bandwidth
- Free tier: 300 build minutes/month
- Automatic HTTPS ✅

---

**Need help?** Check Netlify docs: https://docs.netlify.com/

Your portfolio is production-ready! 🎉
