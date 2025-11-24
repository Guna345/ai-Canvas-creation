# 🚀 GitHub Setup Guide - AI Canvas Studio

Complete guide to get your project from Figma Make to GitHub in under 10 minutes.

---

## 📋 Prerequisites

- GitHub account (create at [github.com](https://github.com))
- Git installed locally ([download here](https://git-scm.com/downloads))
- Node.js 18+ installed ([download here](https://nodejs.org))
- Terminal/Command Prompt access

---

## 🎯 3-Step Process

### Step 1: Prepare Local Project (5 min)
### Step 2: Create GitHub Repository (2 min)
### Step 3: Push & Verify (3 min)

---

## 📁 STEP 1: Prepare Local Project

### 1.1 Create Project Directory

```bash
mkdir ai-canvas-studio
cd ai-canvas-studio
```

### 1.2 Create Folder Structure

```bash
# macOS/Linux
mkdir -p components/ui components/figma styles guidelines

# Windows (PowerShell)
New-Item -ItemType Directory -Path components/ui, components/figma, styles, guidelines
```

### 1.3 Copy Files from Figma Make

**Download/copy these files in order:**

#### Root Files (3)
```
App.tsx              → ai-canvas-studio/App.tsx
README.md            → ai-canvas-studio/README.md
Attributions.md      → ai-canvas-studio/Attributions.md
```

#### Styles (1)
```
styles/globals.css   → ai-canvas-studio/styles/globals.css
```

#### Main Components (5)
```
components/ArtifactToolbar.tsx    → ai-canvas-studio/components/ArtifactToolbar.tsx
components/CodeEditor.tsx         → ai-canvas-studio/components/CodeEditor.tsx
components/LivePreview.tsx        → ai-canvas-studio/components/LivePreview.tsx
components/PromptPanel.tsx        → ai-canvas-studio/components/PromptPanel.tsx
components/ValidationAlert.tsx    → ai-canvas-studio/components/ValidationAlert.tsx
```

#### Figma Components (1)
```
components/figma/ImageWithFallback.tsx → ai-canvas-studio/components/figma/ImageWithFallback.tsx
```

#### UI Components (47)
```
All files from components/ui/* → ai-canvas-studio/components/ui/*
```

### 1.4 Create Configuration Files

Create these new files in your `ai-canvas-studio` directory:

**`package.json`**
```json
{
  "name": "ai-canvas-studio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "description": "AI-powered Interactive Canvas UI for generating live artifacts",
  "keywords": ["react", "typescript", "tailwind", "ai", "canvas", "code-generator"],
  "author": "Your Name",
  "license": "MIT",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "lucide-react": "^0.554.0",
    "chart.js": "^4.4.0",
    "sonner": "^2.0.3",
    "@monaco-editor/react": "^4.6.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.1",
    "@types/react-dom": "^18.3.0",
    "@typescript-eslint/eslint-plugin": "^7.0.0",
    "@typescript-eslint/parser": "^7.0.0",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.17",
    "eslint": "^8.56.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.5",
    "postcss": "^8.4.35",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.3.3",
    "vite": "^5.1.0"
  }
}
```

**`index.html`**
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎨</text></svg>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="AI-powered Interactive Canvas UI for generating live artifacts" />
    <title>AI Canvas Studio</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.tsx"></script>
  </body>
</html>
```

**`main.tsx`**
```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

**`vite.config.ts`**
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
});
```

**`tsconfig.json`**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["./**/*.ts", "./**/*.tsx"],
  "exclude": ["node_modules"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

**`tsconfig.node.json`**
```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

**`.gitignore`**
```
# Dependencies
node_modules/
/.pnp
.pnp.js

# Testing
/coverage

# Production
/build
/dist
dist-ssr

# Environment
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# Figma
.figma
```

**`.eslintrc.cjs`** (optional)
```javascript
module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
}
```

**`LICENSE`**
```
MIT License

Copyright (c) 2024 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### 1.5 Verify File Structure

Your directory should look like this:

```
ai-canvas-studio/
├── components/
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   ├── ui/
│   │   ├── accordion.tsx
│   │   ├── alert-dialog.tsx
│   │   ├── ... (45 more files)
│   │   └── utils.ts
│   ├── ArtifactToolbar.tsx
│   ├── CodeEditor.tsx
│   ├── LivePreview.tsx
│   ├── PromptPanel.tsx
│   └── ValidationAlert.tsx
├── guidelines/
│   └── Guidelines.md
├── styles/
│   └── globals.css
├── .eslintrc.cjs
├── .gitignore
├── App.tsx
├── Attributions.md
├── index.html
├── LICENSE
├── main.tsx
├── package.json
├── README.md
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

### 1.6 Test Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Visit `http://localhost:5173` - your app should work! ✅

If it works, proceed to Step 2. If not, check the troubleshooting section below.

---

## 🐙 STEP 2: Create GitHub Repository

### 2.1 Create Repository on GitHub

1. Go to https://github.com/new
2. Fill in details:
   - **Repository name**: `ai-canvas-studio`
   - **Description**: `AI-powered Interactive Canvas UI for generating live artifacts`
   - **Visibility**: Choose Public or Private
   - ❌ **Don't** initialize with README (you already have one)
   - ❌ **Don't** add .gitignore (you already have one)
   - ❌ **Don't** choose a license (you already have one)
3. Click **"Create repository"**

### 2.2 Note Your Repository URL

You'll see a URL like:
```
https://github.com/YOUR_USERNAME/ai-canvas-studio.git
```

Copy this - you'll need it in Step 3!

---

## 📤 STEP 3: Push to GitHub

### 3.1 Initialize Git Repository

In your `ai-canvas-studio` directory:

```bash
git init
```

### 3.2 Configure Git (First Time Only)

If you haven't used Git before:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 3.3 Add All Files

```bash
git add .
```

### 3.4 Create First Commit

```bash
git commit -m "Initial commit - AI Canvas Studio with full features"
```

### 3.5 Set Main Branch

```bash
git branch -M main
```

### 3.6 Add Remote Repository

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/ai-canvas-studio.git
```

### 3.7 Push to GitHub

```bash
git push -u origin main
```

You may be prompted for your GitHub credentials.

### 3.8 Verify on GitHub

Visit your repository: `https://github.com/YOUR_USERNAME/ai-canvas-studio`

You should see all your files! 🎉

---

## 🎨 BONUS: Add Repository Topics

On your GitHub repository page:

1. Click the ⚙️ icon next to "About"
2. Add topics: `react`, `typescript`, `tailwind`, `ai`, `canvas`, `code-generator`, `figma-make`
3. Save

---

## 🌐 BONUS: Deploy to Vercel (Optional)

### Quick Deploy

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Connect your GitHub account
4. Select `ai-canvas-studio` repository
5. Click "Deploy"

Your app will be live at: `ai-canvas-studio.vercel.app`

---

## 📸 BONUS: Add Screenshots to README

Take screenshots of your app and add them to README:

1. Create `public` folder
2. Add screenshots: `public/screenshot-1.png`, etc.
3. Update README.md with images:

```markdown
## Screenshots

![Main Interface](./public/screenshot-1.png)
![Edit Mode](./public/screenshot-2.png)
```

---

## 🔧 Troubleshooting

### "npm install" fails
```bash
# Clear cache and try again
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Import errors in TypeScript
- Check all import paths use `.tsx` extension
- Verify `tsconfig.json` paths are correct
- Make sure `App.tsx` has default export

### Git push fails
```bash
# If authentication fails, use SSH instead
git remote set-url origin git@github.com:YOUR_USERNAME/ai-canvas-studio.git
```

### Vite build fails
```bash
# Check Node version
node --version  # Should be 18+

# Reinstall Vite
npm install -D vite@latest
```

---

## ✅ Success Checklist

- [ ] All 57 files copied
- [ ] Configuration files created
- [ ] `npm install` completed successfully
- [ ] `npm run dev` works locally
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Repository is public/accessible
- [ ] README displays correctly on GitHub
- [ ] (Optional) Deployed to Vercel

---

## 🎉 You're Live!

Your GitHub repository is ready to share!

**Share your work:**
- 🔗 Repository: `https://github.com/YOUR_USERNAME/ai-canvas-studio`
- 🌐 Live Demo: `https://ai-canvas-studio.vercel.app` (if deployed)

**Next steps:**
- ⭐ Add a star to your own repo
- 📝 Write a blog post about your project
- 🐦 Tweet about it with screenshots
- 👥 Share on LinkedIn
- 📧 Send to friends/colleagues

---

## 📚 Additional Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Need help?** Open an issue in your repository or check the documentation!

Built with ❤️ using Figma Make
