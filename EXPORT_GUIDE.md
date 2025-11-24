# 📦 Export Guide for AI Canvas Studio

## Complete File List

### Root Files (3 files)
```
/App.tsx                    - Main application component with state management
/README.md                  - Project documentation
/Attributions.md           - Third-party attributions
```

### Styles (1 file)
```
/styles/globals.css        - Global CSS with Tailwind theme variables
```

### Main Components (5 files)
```
/components/ArtifactToolbar.tsx    - Toolbar with artifact type selector
/components/CodeEditor.tsx         - Code editor with language conversion
/components/LivePreview.tsx        - Live preview with edit mode
/components/PromptPanel.tsx        - Prompt input with history
/components/ValidationAlert.tsx    - Validation feedback component
```

### Figma Components (1 file)
```
/components/figma/ImageWithFallback.tsx   - Protected system component
```

### ShadCN UI Components (47 files)
```
/components/ui/accordion.tsx
/components/ui/alert-dialog.tsx
/components/ui/alert.tsx
/components/ui/aspect-ratio.tsx
/components/ui/avatar.tsx
/components/ui/badge.tsx
/components/ui/breadcrumb.tsx
/components/ui/button.tsx
/components/ui/calendar.tsx
/components/ui/card.tsx
/components/ui/carousel.tsx
/components/ui/chart.tsx
/components/ui/checkbox.tsx
/components/ui/collapsible.tsx
/components/ui/command.tsx
/components/ui/context-menu.tsx
/components/ui/dialog.tsx
/components/ui/drawer.tsx
/components/ui/dropdown-menu.tsx
/components/ui/form.tsx
/components/ui/hover-card.tsx
/components/ui/input-otp.tsx
/components/ui/input.tsx
/components/ui/label.tsx
/components/ui/menubar.tsx
/components/ui/navigation-menu.tsx
/components/ui/pagination.tsx
/components/ui/popover.tsx
/components/ui/progress.tsx
/components/ui/radio-group.tsx
/components/ui/resizable.tsx
/components/ui/scroll-area.tsx
/components/ui/select.tsx
/components/ui/separator.tsx
/components/ui/sheet.tsx
/components/ui/sidebar.tsx
/components/ui/skeleton.tsx
/components/ui/slider.tsx
/components/ui/sonner.tsx
/components/ui/switch.tsx
/components/ui/table.tsx
/components/ui/tabs.tsx
/components/ui/textarea.tsx
/components/ui/toggle-group.tsx
/components/ui/toggle.tsx
/components/ui/tooltip.tsx
/components/ui/use-mobile.ts
/components/ui/utils.ts
```

### Guidelines (1 file)
```
/guidelines/Guidelines.md   - Development guidelines
```

---

## 🚀 Step-by-Step Export Instructions

### Method 1: Manual File Export (Recommended)

#### Step 1: Create Local Project Structure
```bash
# Create project directory
mkdir ai-canvas-studio
cd ai-canvas-studio

# Create subdirectories
mkdir -p components/ui
mkdir -p components/figma
mkdir -p styles
mkdir -p guidelines
```

#### Step 2: Copy Files from Figma Make
Copy each file from Figma Make to your local directory:

**Root Files:**
1. Copy `/App.tsx` → `./App.tsx`
2. Copy `/README.md` → `./README.md`
3. Copy `/Attributions.md` → `./Attributions.md`

**Styles:**
4. Copy `/styles/globals.css` → `./styles/globals.css`

**Main Components:**
5. Copy `/components/ArtifactToolbar.tsx` → `./components/ArtifactToolbar.tsx`
6. Copy `/components/CodeEditor.tsx` → `./components/CodeEditor.tsx`
7. Copy `/components/LivePreview.tsx` → `./components/LivePreview.tsx`
8. Copy `/components/PromptPanel.tsx` → `./components/PromptPanel.tsx`
9. Copy `/components/ValidationAlert.tsx` → `./components/ValidationAlert.tsx`

**Figma Components:**
10. Copy `/components/figma/ImageWithFallback.tsx` → `./components/figma/ImageWithFallback.tsx`

**UI Components (all 47 files):**
11. Copy all files from `/components/ui/*` → `./components/ui/`

**Guidelines:**
12. Copy `/guidelines/Guidelines.md` → `./guidelines/Guidelines.md`

#### Step 3: Create Additional Required Files

Create `package.json`:
```json
{
  "name": "ai-canvas-studio",
  "version": "1.0.0",
  "type": "module",
  "description": "AI-powered Interactive Canvas UI for generating live artifacts",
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

Create `vite.config.ts`:
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});
```

Create `tsconfig.json`:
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
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["./**/*.ts", "./**/*.tsx"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

Create `tsconfig.node.json`:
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

Create `.gitignore`:
```
# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Production
build/
dist/

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env*.local
.env

# IDEs
.vscode/
.idea/
*.swp
*.swo

# Figma
.figma/
```

Create `index.html` (in root):
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AI Canvas Studio</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.tsx"></script>
  </body>
</html>
```

Create `main.tsx` (in root):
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

Create `LICENSE`:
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

#### Step 4: Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit - AI Canvas Studio"
```

#### Step 5: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `ai-canvas-studio`
3. Description: "AI-powered Interactive Canvas UI for generating live artifacts"
4. Choose Public or Private
5. Don't initialize with README (you already have one)
6. Click "Create repository"

#### Step 6: Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-canvas-studio.git
git push -u origin main
```

#### Step 7: Install Dependencies & Test
```bash
npm install
npm run dev
```

---

## 📋 Quick Copy Checklist

Use this checklist to ensure you've copied everything:

### Core Files
- [ ] `/App.tsx`
- [ ] `/README.md`
- [ ] `/Attributions.md`
- [ ] `/styles/globals.css`

### Main Components
- [ ] `/components/ArtifactToolbar.tsx`
- [ ] `/components/CodeEditor.tsx`
- [ ] `/components/LivePreview.tsx`
- [ ] `/components/PromptPanel.tsx`
- [ ] `/components/ValidationAlert.tsx`

### Figma Components
- [ ] `/components/figma/ImageWithFallback.tsx`

### UI Components (Check if all 47 files copied)
- [ ] All files from `/components/ui/` directory

### Additional Files Created
- [ ] `package.json`
- [ ] `vite.config.ts`
- [ ] `tsconfig.json`
- [ ] `tsconfig.node.json`
- [ ] `.gitignore`
- [ ] `index.html`
- [ ] `main.tsx`
- [ ] `LICENSE`

---

## 🔧 Troubleshooting

### Import Path Issues
If you get import errors, make sure:
1. All files maintain the same relative import paths
2. File extensions are `.tsx` for React components
3. The `@/` alias points to the root directory

### Missing Dependencies
If components don't work:
```bash
npm install lucide-react@0.554.0
npm install chart.js@4.4.0
npm install sonner@2.0.3
npm install @monaco-editor/react
```

### Tailwind Not Working
Make sure `globals.css` is imported in `main.tsx`:
```typescript
import './styles/globals.css';
```

---

## 📦 Alternative: Automated Export Script

Create `export.sh` to automate the export:

```bash
#!/bin/bash

# Create directory structure
mkdir -p ai-canvas-studio/{components/{ui,figma},styles,guidelines}

# Copy all files (adjust paths as needed)
cp App.tsx ai-canvas-studio/
cp README.md ai-canvas-studio/
cp Attributions.md ai-canvas-studio/
cp styles/globals.css ai-canvas-studio/styles/
cp -r components/* ai-canvas-studio/components/

echo "✅ Export complete! Check the ai-canvas-studio directory."
```

Run with:
```bash
chmod +x export.sh
./export.sh
```

---

## 🎉 You're Done!

Your AI Canvas Studio is now ready to share on GitHub!

**Next Steps:**
1. Add a screenshot or demo GIF to your README
2. Set up GitHub Actions for CI/CD (optional)
3. Deploy to Vercel/Netlify (optional)
4. Share your repository link!

**GitHub Repository URL:**
```
https://github.com/YOUR_USERNAME/ai-canvas-studio
```

---

Need help? Check the [GitHub Documentation](https://docs.github.com) or create an issue in your repo!
