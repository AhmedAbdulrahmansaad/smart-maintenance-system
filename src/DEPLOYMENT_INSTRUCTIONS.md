# 🚀 Deployment Instructions - Smart Maintenance Management System

## Quick Deployment Guide for GitHub + Vercel/Netlify

---

## ⚠️ Important Notice

**This project is currently built on Figma Make, not Next.js**

The system is:
- ✅ Already connected to Supabase
- ✅ Fully functional
- ✅ Ready to use immediately in Figma Make

To deploy it as a standalone website, follow these steps:

---

## 📋 Prerequisites

- Node.js 18+ installed
- Git installed
- GitHub account
- Vercel or Netlify account (free tier works)
- Supabase project (already configured)

---

## 🔄 Step-by-Step Deployment

### Step 1: Convert to Standalone React App

```bash
# 1. Create new React TypeScript app
npx create-react-app smart-maintenance-kku --template typescript

# 2. Navigate to the project
cd smart-maintenance-kku

# 3. Install required dependencies
npm install @supabase/supabase-js
npm install react-router-dom
npm install tailwindcss postcss autoprefixer
npm install lucide-react
npm install recharts
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu
npm install @radix-ui/react-label @radix-ui/react-select
npm install @radix-ui/react-separator @radix-ui/react-slot
npm install @radix-ui/react-switch @radix-ui/react-tabs
npm install @radix-ui/react-toast @radix-ui/react-tooltip
npm install class-variance-authority clsx tailwind-merge
npm install date-fns
npm install sonner@2.0.3

# 4. Initialize Tailwind CSS
npx tailwindcss init -p
```

### Step 2: Copy Project Files

Copy the following from Figma Make to your new React app:

```bash
# Copy to src/ directory
src/
├── components/      # All components from /components
├── contexts/        # All contexts
├── pages/          # All pages
├── utils/          # Utilities
├── styles/         # globals.css
└── App.tsx         # Main App component
```

### Step 3: Create Environment Variables

Create `.env.local` in the project root:

```env
# Supabase Configuration
REACT_APP_SUPABASE_URL=https://tpzqizxoazdfmhhxgwml.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwenFpenhvYXpkZm1oaHhnd21sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5MjMwMDksImV4cCI6MjA3NjQ5OTAwOX0.Tp4Jc8-7JKfybkEimHyxZXx9e9wpdFerZ9-fC1drzEs
```

### Step 4: Update Supabase Client

Create `src/utils/supabase/client.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL!;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
export const projectId = 'tpzqizxoazdfmhhxgwml';
export const publicAnonKey = supabaseAnonKey;
```

Update all imports from `'../utils/supabase/info'` to `'../utils/supabase/client'`.

### Step 5: Configure Tailwind

Update `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        // ... add other colors from globals.css
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
```

### Step 6: Update package.json Scripts

Add these scripts:

```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

### Step 7: Test Locally

```bash
# Start development server
npm start

# Visit http://localhost:3000
# Test all features:
# - Sign up
# - Login
# - Create maintenance request
# - View dashboard
# - Change language
# - Toggle dark mode
```

---

## 📦 Deploy to GitHub

### Create GitHub Repository

```bash
# 1. Initialize git (if not already)
git init

# 2. Create .gitignore
echo "node_modules
.env.local
build
.DS_Store" > .gitignore

# 3. Make initial commit
git add .
git commit -m "Initial commit: Smart Maintenance System for KKU Tanumah"

# 4. Create repository on GitHub
# Go to github.com and create new repo: smart-maintenance-kku

# 5. Link and push
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/smart-maintenance-kku.git
git push -u origin main
```

---

## 🌐 Deploy to Vercel

### Method 1: Vercel CLI

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy
vercel

# 4. For production deployment
vercel --prod
```

### Method 2: Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Create React App
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
5. Add Environment Variables:
   ```
   REACT_APP_SUPABASE_URL = https://tpzqizxoazdfmhhxgwml.supabase.co
   REACT_APP_SUPABASE_ANON_KEY = your-anon-key
   ```
6. Click "Deploy"

Your site will be live at: `https://smart-maintenance-kku.vercel.app`

---

## 🌐 Deploy to Netlify

### Method 1: Netlify CLI

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Login
netlify login

# 3. Initialize
netlify init

# 4. Deploy
netlify deploy --prod
```

### Method 2: Netlify Dashboard

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub
4. Select your repository
5. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
6. Add Environment Variables:
   ```
   REACT_APP_SUPABASE_URL = https://tpzqizxoazdfmhhxgwml.supabase.co
   REACT_APP_SUPABASE_ANON_KEY = your-anon-key
   ```
7. Click "Deploy site"

Your site will be live at: `https://smart-maintenance-kku.netlify.app`

---

## ✅ Post-Deployment Checklist

### Verify Functionality

- [ ] Visit the deployed URL
- [ ] Test signup with a new account
- [ ] Test login with created account
- [ ] Create a maintenance request
- [ ] View dashboard statistics
- [ ] Check notifications
- [ ] Toggle language (AR/EN)
- [ ] Toggle dark mode
- [ ] Test on mobile device
- [ ] Test on desktop

### Verify Supabase Connection

```javascript
// Open browser console on your deployed site
// Run this in console:
console.log('Supabase URL:', process.env.REACT_APP_SUPABASE_URL);

// Create a test request and check Network tab
// You should see requests to:
// https://tpzqizxoazdfmhhxgwml.supabase.co/functions/v1/make-server-ed1f4925/*
```

### Performance Check

- [ ] Lighthouse score > 90
- [ ] Page load time < 3 seconds
- [ ] No console errors
- [ ] All images load correctly
- [ ] All icons display properly

---

## 🔧 Troubleshooting

### Issue: Build Fails

**Solution**:
```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: Environment Variables Not Working

**Solution**:
1. Make sure variables start with `REACT_APP_`
2. Restart development server after adding variables
3. For Vercel/Netlify: Add variables in dashboard settings
4. Redeploy after adding variables

### Issue: 404 on Page Refresh

**Solution**:

For **Vercel**, create `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

For **Netlify**, create `public/_redirects`:
```
/*    /index.html   200
```

### Issue: Supabase Connection Error

**Solution**:
```typescript
// Check Supabase configuration
import { supabase } from './utils/supabase/client';

// Test connection
const testConnection = async () => {
  const { data, error } = await supabase.auth.getSession();
  console.log('Session:', data);
  console.log('Error:', error);
};
```

---

## 📊 Configure Supabase Policies

Your Edge Functions are already configured. If you need to add database policies:

```sql
-- Example: Allow users to view their own profile
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

-- Example: Allow users to insert their own maintenance requests
CREATE POLICY "Users can create requests"
ON maintenance_requests FOR INSERT
WITH CHECK (auth.uid() = reported_by);
```

**Note**: Since you're using KV Store, you don't need to set up traditional database policies.

---

## 🎨 Custom Domain (Optional)

### Vercel

1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### Netlify

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS:
   ```
   Type: CNAME
   Name: www
   Value: your-site.netlify.app
   ```

---

## 📈 Monitoring and Analytics

### Add Google Analytics (Optional)

1. Get GA tracking ID from [analytics.google.com](https://analytics.google.com)
2. Add to `public/index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Vercel Analytics

1. Install: `npm install @vercel/analytics`
2. Add to `App.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <YourApp />
      <Analytics />
    </>
  );
}
```

---

## 🔄 Continuous Deployment

Once connected to GitHub:

### Automatic Deployments

- ✅ Every push to `main` branch → Auto-deploy to production
- ✅ Pull requests → Preview deployments
- ✅ Rollback available in dashboard

### Manual Deployments

**Vercel**:
```bash
vercel --prod
```

**Netlify**:
```bash
netlify deploy --prod
```

---

## 📝 Documentation Files

After deployment, update these files with your URLs:

### README.md
```markdown
# Smart Maintenance Management System

Live Demo: https://smart-maintenance-kku.vercel.app
GitHub: https://github.com/YOUR_USERNAME/smart-maintenance-kku
```

### DEPLOYMENT_GUIDE.md
Add your deployment info:
- Production URL
- Deployment date
- Deployment platform (Vercel/Netlify)

---

## 🎓 Project Information

### Development Team
- **Ali Mohammed Ali Alshehri** (446819928)
- **Muhannad Yahya Al-Ahmari** (446819931)
- **Mohammed Alshehri** (446809008)

### Academic Details
- **Institution**: King Khalid University - Tanumah Branch
- **Department**: Information Technology
- **Academic Year**: 2025/2026
- **Supervisor**: Dr. Abdulaziz Al-Shaari

---

## 📞 Support

For deployment issues or questions:

- 📧 Email: support@kku.edu.sa
- 📚 Documentation: Check `DEPLOYMENT_GUIDE_UPDATED.md`
- 🐛 Issues: Open an issue on GitHub

---

## 🏆 Success Criteria

Your deployment is successful when:

- ✅ Site is accessible via HTTPS
- ✅ All pages load correctly
- ✅ Authentication works
- ✅ Data persists in Supabase
- ✅ Real-time notifications work
- ✅ Responsive on all devices
- ✅ No console errors
- ✅ Dark mode works
- ✅ Language toggle works

---

<div align="center">

## 🎉 Congratulations!

Your Smart Maintenance Management System is now live!

**Built with ❤️ using React, Supabase & Tailwind CSS**

---

© 2025 King Khalid University - Tanumah Branch  
All Rights Reserved

</div>
