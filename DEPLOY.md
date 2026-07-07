# Deploy CineFest to Railway (Step-by-Step)

---

## Step 1: Push to GitHub

### 1.1 Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click **+** (top right) → **New repository**
3. Repository name: `cinefest`
4. Choose **Public** (or Private)
5. **DO NOT** initialize with README (we already have one)
6. Click **Create repository**

### 1.2 Push Your Code to GitHub

Open terminal in your project folder and run:

```bash
# Go to project folder
cd /mnt/agents/output/app

# Check if git is initialized
git status

# If not initialized, run:
git init

# Add all files
git add .

# Commit
git commit -m "Initial CineFest deployment"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/cinefest.git

# Push to GitHub
git push -u origin main

# If "main" doesn't work, try:
git push -u origin master
```

### 1.3 Verify on GitHub

- Visit `https://github.com/YOUR_USERNAME/cinefest`
- You should see all files uploaded

---

## Step 2: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click **Sign Up** → **Continue with GitHub**
3. Authorize Railway to access your GitHub
4. Complete signup (you may need to verify email)

---

## Step 3: Deploy on Railway

### Method A: Deploy from GitHub Repo (Recommended)

1. **Login** to [railway.app](https://railway.app)
2. Click **New Project**
3. Select **Deploy from GitHub repo**
4. Choose your `cinefest` repository
5. Railway will auto-detect Node.js and deploy!

### Method B: Railway CLI (Advanced)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Link project
railway link

# Deploy
railway up
```

---

## Step 4: Get Your Railway URL

1. In Railway dashboard, click your project
2. Click the deployed service
3. Go to **Settings** tab
4. Under **Environment → Public Networking**
5. Your URL looks like: `https://cinefest-production-XXXX.up.railway.app`

**Save this URL!** You'll need it for Step 5.

---

## Step 5: Update CORS Settings (IMPORTANT!)

After deployment, update the CORS in `api/boot.ts`:

```typescript
// Line ~35 in api/boot.ts
app.use(cors({
  origin: [
    "https://cinefest-production-XXXX.up.railway.app",  // <-- YOUR RAILWAY URL
  ],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));
```

Then push the update:
```bash
git add .
git commit -m "Update CORS for Railway"
git push
```

Railway will auto-redeploy.

---

## Step 6: Verify Deployment

1. Visit your Railway URL
2. You should see the CineFest app
3. Test: `https://your-url.up.railway.app/api/health`
   - Should return `{"status":"ok", ...}`

---

## Railway Free Tier Limits

| Feature | Limit |
|---------|-------|
| Execution Time | 500 hours/month |
| RAM | 512 MB |
| Disk | 1 GB |
| Bandwidth | 100 GB/month |
| Projects | 5 |

**Tip**: Add a credit card to get $5/month free credit (no charges unless you exceed).

---

## Environment Variables (Optional)

If you need custom env vars, set them in Railway dashboard:

1. Go to your project → **Variables** tab
2. Click **New Variable**
3. Add your variables:

| Variable | Description |
|----------|-------------|
| `NODE_ENV` | `production` (auto-set) |
| `PORT` | `3000` (auto-set) |

---

## Troubleshooting

### Build Failed?
Check Railway logs:
1. Go to your project → **Deployments** tab
2. Click the failed deployment
3. View **Build Logs**

### App won't start?
1. Check **Deploy Logs** in Railway
2. Ensure `npm start` script works locally
3. Verify `PORT` env var is being used

### Health check failing?
1. Check if `/api/health` returns 200
2. Verify `railway.toml` healthcheckPath is correct

### Update deployed app?
```bash
# Make changes locally
git add .
git commit -m "Your changes"
git push
# Railway auto-deploys!
```

---

## Custom Domain (Optional)

1. Railway dashboard → **Settings** → **Public Networking**
2. Click **Custom Domain**
3. Enter your domain (e.g., `cinefest.yourdomain.com`)
4. Add DNS records as instructed
5. Wait for SSL certificate (auto-generated)

---

## Files for Railway Deployment

These files are already included in your project:

| File | Purpose |
|------|---------|
| `railway.toml` | Railway deployment config |
| `nixpacks.toml` | Build configuration |
| `package.json` | Dependencies and scripts |
| `api/boot.ts` | Server with security & health check |

You don't need to modify these unless you have specific requirements.
