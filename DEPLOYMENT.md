# 🚀 MediaHub Deployment Guide

## 🌐 **Make Your App Accessible from Anywhere**

This guide will help you deploy MediaHub so it's accessible from any WiFi network, just like a real website!

## 🎯 **Recommended Approach: Vercel + GitHub (FREE)**

### **Step 1: Prepare Your Code**
```bash
# Run the deployment helper
.\deploy.ps1
```

### **Step 2: Create GitHub Repository**
1. Go to [github.com](https://github.com) and sign in
2. Click "New repository"
3. Name it: `mediahub`
4. Make it **Public** (required for free Vercel deployment)
5. Don't initialize with README (we already have one)
6. Click "Create repository"

### **Step 3: Push to GitHub**
```bash
git remote add origin https://github.com/YOUR_USERNAME/mediahub.git
git branch -M main
git push -u origin main
```

### **Step 4: Deploy to Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your `mediahub` repository
5. **Add Environment Variables:**
   - `NEXT_PUBLIC_SUPABASE_URL`: `https://rwdigqszptqrbhgazkwi.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your anon key
6. Click "Deploy"

**🎉 Result**: Your app will be live at `https://mediahub-YOUR_USERNAME.vercel.app`

## 🔧 **Update Supabase for Production**

### **Update Authentication Settings**
1. Go to [https://rwdigqszptqrbhgazkwi.supabase.co](https://rwdigqszptqrbhgazkwi.supabase.co)
2. Go to **Authentication** → **Settings**
3. Update **Site URL** to your Vercel domain
4. Add your Vercel domain to **Additional Redirect URLs**

### **Example Supabase Settings**
```
Site URL: https://mediahub-yourusername.vercel.app
Additional Redirect URLs: 
- http://localhost:3000
- https://mediahub-yourusername.vercel.app
```

## 🌍 **Custom Domain (Optional)**

Want a custom domain like `mediahub.com`?

### **Step 1: Buy a Domain**
- [Namecheap](https://namecheap.com) - Good prices
- [GoDaddy](https://godaddy.com) - Popular choice
- [Google Domains](https://domains.google) - Simple setup

### **Step 2: Configure in Vercel**
1. Go to your Vercel project → Settings → Domains
2. Add your custom domain
3. Follow Vercel's DNS configuration instructions

### **Step 3: Update Supabase**
Add your custom domain to Supabase redirect URLs

## 📱 **Alternative: Local Network Access**

Want to test from other devices on your WiFi?

### **Update Next.js Config**
```javascript
// next.config.js
module.exports = {
  // ... existing config
  experimental: {
    serverComponentsExternalPackages: ['@supabase/supabase-js']
  }
}
```

### **Start with Network Binding**
```bash
npm run dev -- -H 0.0.0.0
```

**Access from other devices**: `http://YOUR_LOCAL_IP:3000`

## 🔄 **Automatic Deployments**

### **Enable Auto-Deploy**
1. In Vercel, go to your project settings
2. Enable "Auto Deploy" 
3. Every time you push to GitHub, Vercel will automatically deploy

### **Environment Variables**
Vercel will remember your environment variables, so you only need to set them once.

## 🧪 **Testing Your Deployment**

### **Test from Different Networks**
1. **Mobile data**: Turn off WiFi, visit your Vercel URL
2. **Different WiFi**: Go to a friend's house, coffee shop, etc.
3. **Different devices**: Test on phone, tablet, different computers

### **Test All Features**
- ✅ Authentication (sign up/sign in)
- ✅ File uploads
- ✅ Media browsing
- ✅ Playlist creation
- ✅ Global player

## 🚨 **Troubleshooting**

### **Common Issues**

1. **"Build failed in Vercel"**
   - Check your `.env.local` file exists locally
   - Verify all environment variables are set in Vercel
   - Check the build logs for specific errors

2. **"Supabase connection failed"**
   - Verify your Supabase project is active
   - Check that environment variables are correct in Vercel
   - Ensure Supabase redirect URLs include your Vercel domain

3. **"Authentication not working"**
   - Update Supabase redirect URLs
   - Check that your Vercel domain is added
   - Verify email confirmations are enabled

### **Getting Help**
- Check Vercel build logs for detailed errors
- Verify Supabase project status
- Test locally first: `npm run build`

## 🎯 **Next Steps After Deployment**

1. **Test thoroughly** from different networks and devices
2. **Share your URL** with friends and family
3. **Upload some media** to test the full workflow
4. **Consider a custom domain** for a more professional look

## 💰 **Costs**

- **Vercel**: FREE for personal projects
- **Supabase**: FREE tier (2GB database, 1GB file storage)
- **Custom Domain**: ~$10-15/year
- **Total**: FREE to start, ~$15/year for custom domain

---

## 🚀 **Quick Start Commands**

```bash
# 1. Run deployment helper
.\deploy.ps1

# 2. After creating GitHub repo
git remote add origin https://github.com/YOUR_USERNAME/mediahub.git
git branch -M main
git push -u origin main

# 3. Deploy to Vercel (via web interface)
# 4. Update Supabase settings
# 5. Test from anywhere! 🌍
```

**Your app will be accessible from any WiFi network, just like a real website!** 🎉
