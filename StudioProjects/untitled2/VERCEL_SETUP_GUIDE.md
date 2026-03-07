# 🚀 Vercel Environment Variables Setup Guide

## Quick Copy-Paste Values

Use these exact values when adding environment variables in Vercel:

### Variable 1: VITE_SUPABASE_PROJECT_ID
```
zvbhaehxojklmzylpjri
```

### Variable 2: VITE_SUPABASE_URL
```
https://zvbhaehxojklmzylpjri.supabase.co
```

### Variable 3: VITE_SUPABASE_PUBLISHABLE_KEY
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp2YmhhZWh4b2prbG16eWxwanJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MTUyNjUsImV4cCI6MjA4ODM5MTI2NX0.D0yYFJe3e4qdnVgYZ9ouUxuBncNLukH_WahrKW1FFrU
```

---

## Step-by-Step Instructions

### 1. Go to Vercel Dashboard
Visit: https://vercel.com/dashboard

### 2. Select Your Project
Find and click on your `hostel-hub` project

### 3. Open Environment Variables Settings
- Click on **Settings** tab
- Click on **Environment Variables** in the left sidebar

### 4. Add Each Variable

For each of the 3 variables above:

1. Click **"Add New"** button
2. Enter the **Variable Name** (e.g., `VITE_SUPABASE_PROJECT_ID`)
3. Copy and paste the **Value** from above
4. Select **all environments**:
   - ✅ Production
   - ✅ Preview
   - ✅ Development
5. Click **"Save"**

### 5. Trigger Redeploy

After adding all 3 variables:

1. Go to **Deployments** tab
2. Find the latest deployment
3. Click the **three dots (⋯)** menu
4. Click **"Redeploy"**
5. Confirm the redeploy

### 6. Wait for Deployment

- Deployment typically takes 2-3 minutes
- You'll see a progress indicator
- Wait until it shows "Ready"

### 7. Test the Website

1. **Clear your browser cache** or use **Incognito mode**
2. Visit your website
3. Try logging in with your super user credentials:
   - Email: `studentalpha@gmail.com`
   - Password: (your password)
4. Should work now! ✅

---

## Verification Checklist

After deployment completes:

- [ ] Website loads without errors
- [ ] Login page appears correctly
- [ ] Super user can log in successfully
- [ ] Dashboard loads after login
- [ ] No console errors in browser (F12)

---

## Troubleshooting

### Still getting "Invalid credentials"?

1. **Clear browser cache completely**:
   - Chrome: `Ctrl+Shift+Delete` / `Cmd+Shift+Delete`
   - Select "All time"
   - Check "Cached images and files"
   - Click "Clear data"

2. **Check browser console** (F12):
   - Go to Network tab
   - Try to login
   - Look for Supabase API calls
   - Should see `zvbhaehxojklmzylpjri.supabase.co` in URLs

3. **Verify environment variables**:
   - Go back to Vercel Settings → Environment Variables
   - Make sure all 3 variables are set correctly
   - Check for typos or extra spaces

### Deployment failed?

1. Go to Deployments tab
2. Click on the failed deployment
3. Check the build logs for errors
4. Common issues:
   - Missing dependencies
   - Build script errors
   - Environment variable syntax errors

---

## Alternative: Use Vercel CLI

If you prefer command line:

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Link your project
cd hostel-hub
vercel link

# Add environment variables
vercel env add VITE_SUPABASE_PROJECT_ID
# Enter: zvbhaehxojklmzylpjri

vercel env add VITE_SUPABASE_URL
# Enter: https://zvbhaehxojklmzylpjri.supabase.co

vercel env add VITE_SUPABASE_PUBLISHABLE_KEY
# Enter: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp2YmhhZWh4b2prbG16eWxwanJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MTUyNjUsImV4cCI6MjA4ODM5MTI2NX0.D0yYFJe3e4qdnVgYZ9ouUxuBncNLukH_WahrKW1FFrU

# Redeploy
vercel --prod
```

---

## Expected Result

After successful setup:

✅ Flutter app login works  
✅ Website login works  
✅ Both use the same Supabase project (`zvbhaehxojklmzylpjri`)  
✅ Data syncs between Flutter and website  
✅ Super user can access both platforms  

---

## Need Help?

If you're still having issues after following these steps, check:

1. Vercel deployment logs for build errors
2. Browser console for JavaScript errors
3. Network tab for failed API requests
4. Supabase dashboard for authentication logs

---

**Last Updated**: March 8, 2026  
**Project**: Hostel Hub  
**Supabase Project**: zvbhaehxojklmzylpjri
