# Delta Production - Netlify Deployment Guide

## Overview
This guide will help you deploy the Delta Production website to Netlify with your own custom domain.

## Prerequisites
- Netlify account (sign up at https://netlify.com)
- GitHub account (recommended for easier deployments)
- Node.js 18+ installed locally
- pnpm package manager

## Step 1: Prepare Your Project

### Extract the ZIP File
```bash
unzip delta-production-accessible.zip
cd delta-production-accessible
```

### Install Dependencies
```bash
pnpm install
```

### Build the Project
```bash
pnpm build
```

This will create a `dist` folder with your production-ready website.

## Step 2: Deploy to Netlify

### Option A: Using Netlify CLI (Recommended)

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Login to Netlify**
```bash
netlify login
```
This will open your browser to authenticate.

3. **Deploy Your Site**
```bash
netlify deploy --prod --dir=dist
```

4. **Get Your Site URL**
After deployment, Netlify will provide you with a URL like:
- `https://your-site-name.netlify.app`

### Option B: Using Netlify Web Dashboard

1. Go to https://app.netlify.com
2. Click "Add new site" → "Deploy manually"
3. Drag and drop the `dist` folder
4. Wait for deployment to complete
5. Your site will be live at a Netlify subdomain

## Step 3: Connect Your Custom Domain

### If You Have a Domain from Netlify
1. In Netlify Dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Enter your domain name
4. Follow the instructions to update DNS settings

### If You Have a Domain from Another Provider
1. In Netlify Dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Enter your domain name
4. Update your domain's DNS settings to point to Netlify:
   - Add these nameservers at your domain provider:
     - `dns1.p01.nsone.net`
     - `dns2.p01.nsone.net`
     - `dns3.p01.nsone.net`
     - `dns4.p01.nsone.net`

## Step 4: Set Up Environment Variables

Your website requires several environment variables for the admin system to work:

1. In Netlify Dashboard, go to "Site settings" → "Build & deploy" → "Environment"
2. Add the following variables:

```
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_jwt_secret_key
VITE_APP_TITLE=Delta Production
VITE_APP_LOGO=/logo.svg
```

**Note**: These variables should be provided by your hosting provider or database service.

## Step 5: Configure Build Settings

In Netlify Dashboard:
1. Go to "Site settings" → "Build & deploy"
2. Set these values:
   - **Build command**: `pnpm build`
   - **Publish directory**: `dist`
   - **Node version**: `18.x` or higher

## Step 6: Enable HTTPS

Netlify automatically provides free HTTPS certificates. No additional configuration needed!

## Troubleshooting

### Build Fails
- Ensure all dependencies are installed: `pnpm install`
- Check that Node.js version is 18+: `node --version`
- Clear cache and rebuild: `pnpm build`

### Database Connection Issues
- Verify DATABASE_URL environment variable is set correctly
- Check database credentials and connection string
- Ensure database is accessible from Netlify servers

### Admin Features Not Working
- Verify all environment variables are set in Netlify
- Check browser console for error messages
- Ensure JWT_SECRET is configured

## Important Notes

### Admin System
- **Primary Admin Email**: tharunila20@gmail.com
- Only admins can:
  - Upload and manage files
  - Create and edit news articles
  - Promote other users to admin
- Users must log in first before becoming admin

### File Storage
- Files are stored in cloud storage (S3)
- Maximum file size depends on your storage provider
- All files are accessible via download links

### News Management
- News articles are stored in the database
- Admins can create, edit, and delete articles
- Articles appear on the homepage

### Security
- All admin operations require authentication
- Passwords are handled by Manus OAuth
- Database credentials should never be committed to version control

## Support & Help

For issues with:
- **Netlify Deployment**: Visit https://docs.netlify.com
- **Your Website**: Check the browser console for errors
- **Database Issues**: Contact your database provider

## Next Steps

1. Deploy your website to Netlify
2. Test all features (login, file upload, news creation)
3. Configure your custom domain
4. Share your website URL with your community!

## Useful Commands

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Run tests
pnpm test

# Format code
pnpm format

# Push database changes
pnpm db:push
```

---

**Your website is now ready to serve the blind gaming community!** 🎮♿

For questions or support, contact the Delta Production team.
