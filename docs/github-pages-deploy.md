# GitHub Pages Deployment Guide

This guide will walk you through deploying your Hyperfocus Zone Support Hub to GitHub Pages.

## Prerequisites

- A GitHub account
- Your project repository on GitHub
- Node.js and npm/yarn installed locally

## Step 1: Update package.json

1. Add these scripts to your `package.json`:

   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build",
     "build": "your-build-command",
     "start": "your-start-command"
   }
   ```

2. Add the homepage field:

   ```json
   "homepage": "https://yourusername.github.io/your-repo-name"
   ```

## Step 2: Install Required Dependencies

```bash
yarn add gh-pages --save-dev
```

## Step 3: Configure GitHub Actions

Create a new workflow file at `.github/workflows/gh-pages.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout
        uses: actions/checkout@v3
        with:
          persist-credentials: false
          fetch-depth: 0
          
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18.x'
          
      - name: Install Dependencies
        run: yarn install --frozen-lockfile
        
      - name: Build
        run: yarn build
        
      - name: Deploy to GitHub Pages
        uses: JamesIves/github-pages-deploy-action@v4
        with:
          folder: build
          branch: gh-pages
          token: ${{ secrets.GITHUB_TOKEN }}
```

## Step 4: Configure GitHub Pages

1. Go to your repository's Settings tab
2. Click on "Pages" in the left sidebar
3. Set "Source" to "GitHub Actions"
4. Click "Configure" and follow the prompts

## Step 5: Update API Base URL

In your frontend code, update the API base URL to use a relative path:

```javascript
// In your API config
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '/api' 
  : 'http://localhost:5000';
```

## Step 6: Add a 404.html

Create a `public/404.html` file to handle client-side routing:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Redirecting...</title>
    <script>
      // Single Page Apps for GitHub Pages
      (function() {
        var redirect = sessionStorage.redirect;
        delete sessionStorage.redirect;
        if (redirect && redirect != location.href) {
          history.replaceState(null, null, redirect);
        }
      })();
    </script>
    <meta http-equiv="refresh" content="0; URL='/'" />
  </head>
  <body>
    <h1>Redirecting...</h1>
    <p>If you are not redirected, <a href="/">click here</a>.</p>
  </body>
</html>
```

## Step 7: Deploy

Commit and push your changes:

```bash
git add .
git commit -m "Add GitHub Pages deployment"
git push origin main
```

## Step 8: Verify Deployment

1. Go to your repository's Actions tab
2. Wait for the workflow to complete
3. Visit `https://yourusername.github.io/your-repo-name`

## Troubleshooting

### Common Issues

1. **404 Errors**
   - Ensure `homepage` in package.json is correct
   - Check if the build folder exists after build
   - Verify GitHub Pages is enabled in repository settings

2. **API Not Working**
   - Make sure to use relative paths for API calls
   - Check CORS settings on your backend
   - Verify environment variables are set correctly

3. **Routing Issues**
   - Ensure you have a 404.html in your public folder
   - Check if your SPA routing is configured correctly

### Need Help?

If you encounter any issues, please:
1. Check the GitHub Actions logs
2. Review the browser's developer console for errors
3. Open an issue in the repository

## Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Pages Action](https://github.com/JamesIves/github-pages-deploy-action)
- [Create React App Deployment](https://create-react-app.dev/docs/deployment/#github-pages)
