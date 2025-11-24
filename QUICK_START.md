# ⚡ Quick Start Guide - AI Canvas Studio

## 🎯 In 5 Minutes or Less

### Step 1: Copy These Files (57 total)

#### Essential Files (Copy First)
```
✅ App.tsx
✅ styles/globals.css
✅ components/ArtifactToolbar.tsx
✅ components/CodeEditor.tsx
✅ components/LivePreview.tsx
✅ components/PromptPanel.tsx
✅ components/ValidationAlert.tsx
✅ components/figma/ImageWithFallback.tsx
```

#### UI Components (Copy Entire Folder)
```
✅ components/ui/* (all 47 files)
```

### Step 2: Create These New Files

**package.json**
```json
{
  "name": "ai-canvas-studio",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "lucide-react": "^0.554.0",
    "chart.js": "^4.4.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "tailwindcss": "^4.0.0",
    "vite": "^5.1.0"
  }
}
```

**index.html**
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AI Canvas Studio</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.tsx"></script>
  </body>
</html>
```

**main.tsx**
```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### Step 3: Install & Run

```bash
npm install
npm run dev
```

---

## 📤 Push to GitHub (3 Commands)

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/ai-canvas-studio.git
git push -u origin main
```

---

## 🏗️ Project Structure

```
ai-canvas-studio/
├── components/
│   ├── ArtifactToolbar.tsx
│   ├── CodeEditor.tsx
│   ├── LivePreview.tsx
│   ├── PromptPanel.tsx
│   ├── ValidationAlert.tsx
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   └── ui/ (47 files)
├── styles/
│   └── globals.css
├── App.tsx
├── main.tsx
├── index.html
├── package.json
└── README.md
```

---

## 🎨 Key Features Checklist

After setup, verify these work:

- [ ] Generate Website artifact
- [ ] Generate Chart artifact
- [ ] Generate Documentation artifact
- [ ] Code language conversion (dropdown in editor)
- [ ] Color palette editor (palette icon)
- [ ] Edit mode - click text to change colors (cursor icon)
- [ ] Test case generation (clipboard icon)
- [ ] Responsive viewport switching (desktop/tablet/mobile)
- [ ] Copy code to clipboard

---

## 🐛 Common Issues

**Import errors?**
→ Check all files use relative imports (`./` or `../`)

**Tailwind not working?**
→ Verify `globals.css` imported in `main.tsx`

**Components not found?**
→ Make sure all 47 UI components copied to `components/ui/`

**Can't run dev server?**
→ Delete `node_modules`, run `npm install` again

---

## 📧 Need Help?

See the full `EXPORT_GUIDE.md` for detailed instructions!

---

Built with ❤️ using React + TypeScript + Tailwind CSS
