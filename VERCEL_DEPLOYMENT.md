# Vercel Deployment Guide

## Prerequisites
1. Node.js 16+ installed
2. Vercel account (free tier available at https://vercel.com)
3. GitHub account with repository

## Step 1: Prepare your project
```bash
npm install
npm run build
```

## Step 2: Deploy to Vercel

### Option A: Using Vercel CLI
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

### Option B: Using Vercel Dashboard
1. Go to https://vercel.com/new
2. Select your GitHub repository
3. Click "Deploy"
4. Your app will be live!

## Step 3: Access Admin Panel
- Your website: `https://your-project-name.vercel.app`
- Admin login: `https://your-project-name.vercel.app/admin`
- Password: `admin@123`

## Environment Variables
Add these in Vercel Project Settings > Environment Variables:
```
VITE_APP_NAME=Portfolio Admin Panel
```

## Features
✅ Admin authentication (password: admin@123)
✅ Protected admin dashboard at /admin/dashboard
✅ Portfolio management interface
✅ Fully responsive design
✅ Optimized for production

## Security Notes
⚠️ Change the default password in production!
⚠️ Consider implementing:
   - Backend API for authentication
   - Database for storing projects
   - Two-factor authentication
   - Rate limiting on login attempts

## Troubleshooting

### Build fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node version: `node --version` (should be 16+)

### Admin panel not loading
- Check browser console for errors
- Clear localStorage and try again
- Ensure you're using the correct password

### Static assets not loading
- Check browser's Network tab
- Ensure public folder is correctly configured
- Verify vercel.json rewrites

## Support
For Vercel support: https://vercel.com/support
For project issues: Check GitHub repository
