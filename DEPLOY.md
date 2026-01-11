# Deploying to Vercel

## Quick Deploy Instructions

### Option 1: Using Vercel CLI (Recommended)

1. **Login to Vercel:**
   ```bash
   vercel login
   ```
   This will open your browser to authenticate with Vercel.

2. **Deploy the project:**
   ```bash
   vercel --yes
   ```
   Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No**
   - Project name? (Press Enter for default or enter a custom name)
   - Directory? (Press Enter for current directory)

3. **Deploy to production:**
   ```bash
   vercel --prod
   ```

### Option 2: Using Vercel Dashboard (Easiest)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Import your Git repository (GitHub/GitLab/Bitbucket)
   - Or drag and drop the project folder
4. Configure:
   - **Framework Preset:** Other
   - **Root Directory:** ./
   - **Build Command:** (leave empty)
   - **Output Directory:** ./
5. Click **"Deploy"**

### Option 3: GitHub Integration

1. Push your code to GitHub:
   ```bash
   git remote add origin <your-github-repo-url>
   git push -u origin master
   ```

2. Go to Vercel Dashboard
3. Click **"Add New Project"**
4. Import from GitHub
5. Select your repository
6. Configure and deploy

## Project Configuration

The project includes a `vercel.json` configuration file that:
- Sets up proper routing for the SPA
- Configures static file serving
- Ensures all routes serve `index.html`

## After Deployment

Once deployed, Vercel will provide you with:
- A production URL (e.g., `your-project.vercel.app`)
- Automatic HTTPS
- Global CDN distribution
- Automatic deployments on git push (if connected to Git)

## Environment Variables (Future)

If you add backend functionality later, you can add environment variables in:
- Vercel Dashboard → Project → Settings → Environment Variables

## Troubleshooting

- **Build fails:** Make sure all file paths are correct
- **404 errors:** Check that `vercel.json` rewrites are configured correctly
- **Assets not loading:** Verify paths are relative (not absolute)

## Current Status

✅ Project is ready for deployment
✅ Git repository initialized
✅ Vercel configuration file created
✅ All files committed

Next step: Run `vercel login` and then `vercel --yes` to deploy!
