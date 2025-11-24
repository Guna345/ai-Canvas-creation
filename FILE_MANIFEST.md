# 📋 Complete File Manifest - AI Canvas Studio

## Total Files: 57

---

## 📁 Root Directory (3 files)

| File | Size | Description |
|------|------|-------------|
| `App.tsx` | ~58KB | Main application component with state management, artifact generation logic, and test case generation |
| `README.md` | ~7KB | Project documentation with features, installation, and usage guide |
| `Attributions.md` | <1KB | Third-party library attributions |

---

## 🎨 Styles Directory (1 file)

| File | Size | Description |
|------|------|-------------|
| `styles/globals.css` | ~6KB | Global CSS with Tailwind v4 theme variables, typography, and dark mode |

---

## 🧩 Components Directory (5 files)

| File | Size | Description |
|------|------|-------------|
| `components/ArtifactToolbar.tsx` | ~2KB | Toolbar with artifact type tabs (Website/Chart/Documentation), Preview button, and Test Case generator |
| `components/CodeEditor.tsx` | ~12KB | Monaco-based code editor with syntax highlighting, language conversion dropdown, file upload, and copy functionality |
| `components/LivePreview.tsx` | ~20KB | Live preview with responsive viewports, edit mode for text color changes, color palette extractor, and iframe rendering |
| `components/PromptPanel.tsx` | ~5KB | Prompt input textarea with history sidebar, artifact type context, and generate button |
| `components/ValidationAlert.tsx` | ~3KB | Alert component displaying validation warnings, errors, and fixes with dismiss functionality |

---

## 🖼️ Figma Components (1 file)

| File | Size | Description |
|------|------|-------------|
| `components/figma/ImageWithFallback.tsx` | ~2KB | Protected system component for image rendering with fallback support |

---

## 🎭 UI Components Directory (47 files)

All ShadCN UI components with dark theme support:

### Layout & Structure
| File | Description |
|------|-------------|
| `components/ui/accordion.tsx` | Collapsible content sections |
| `components/ui/aspect-ratio.tsx` | Maintains content aspect ratio |
| `components/ui/card.tsx` | Container with header, content, footer |
| `components/ui/collapsible.tsx` | Expandable/collapsible panel |
| `components/ui/resizable.tsx` | Resizable panel groups |
| `components/ui/scroll-area.tsx` | Custom scrollable area |
| `components/ui/separator.tsx` | Visual divider line |
| `components/ui/sidebar.tsx` | Collapsible sidebar navigation |
| `components/ui/tabs.tsx` | Tabbed interface |

### Navigation
| File | Description |
|------|-------------|
| `components/ui/breadcrumb.tsx` | Breadcrumb navigation |
| `components/ui/menubar.tsx` | Horizontal menu bar |
| `components/ui/navigation-menu.tsx` | Complex navigation menu |
| `components/ui/pagination.tsx` | Page navigation controls |

### Feedback & Overlays
| File | Description |
|------|-------------|
| `components/ui/alert.tsx` | Static notification message |
| `components/ui/alert-dialog.tsx` | Modal confirmation dialog |
| `components/ui/dialog.tsx` | Modal dialog overlay |
| `components/ui/drawer.tsx` | Slide-in panel |
| `components/ui/hover-card.tsx` | Hover-triggered popover |
| `components/ui/popover.tsx` | Floating content panel |
| `components/ui/sheet.tsx` | Side panel overlay |
| `components/ui/sonner.tsx` | Toast notification system |
| `components/ui/tooltip.tsx` | Hover tooltip |

### Forms & Inputs
| File | Description |
|------|-------------|
| `components/ui/button.tsx` | Button with variants |
| `components/ui/calendar.tsx` | Date picker calendar |
| `components/ui/checkbox.tsx` | Checkbox input |
| `components/ui/command.tsx` | Command palette/search |
| `components/ui/form.tsx` | Form wrapper with validation |
| `components/ui/input.tsx` | Text input field |
| `components/ui/input-otp.tsx` | OTP/PIN input |
| `components/ui/label.tsx` | Form label |
| `components/ui/radio-group.tsx` | Radio button group |
| `components/ui/select.tsx` | Dropdown select |
| `components/ui/slider.tsx` | Range slider |
| `components/ui/switch.tsx` | Toggle switch |
| `components/ui/textarea.tsx` | Multi-line text input |

### Display & Data
| File | Description |
|------|-------------|
| `components/ui/avatar.tsx` | User avatar with fallback |
| `components/ui/badge.tsx` | Status/label badge |
| `components/ui/carousel.tsx` | Image/content carousel |
| `components/ui/chart.tsx` | Chart wrapper for Recharts |
| `components/ui/progress.tsx` | Progress bar |
| `components/ui/skeleton.tsx` | Loading placeholder |
| `components/ui/table.tsx` | Data table |

### Menus
| File | Description |
|------|-------------|
| `components/ui/context-menu.tsx` | Right-click menu |
| `components/ui/dropdown-menu.tsx` | Dropdown action menu |

### Controls
| File | Description |
|------|-------------|
| `components/ui/toggle.tsx` | Toggle button |
| `components/ui/toggle-group.tsx` | Toggle button group |

### Utilities
| File | Description |
|------|-------------|
| `components/ui/use-mobile.ts` | Hook for mobile detection |
| `components/ui/utils.ts` | Utility functions (cn, etc.) |

---

## 📖 Guidelines Directory (1 file)

| File | Size | Description |
|------|------|-------------|
| `guidelines/Guidelines.md` | ~2KB | Development guidelines and best practices |

---

## 📊 File Statistics

### By Type
- **TypeScript/TSX**: 54 files
- **CSS**: 1 file
- **Markdown**: 2 files (Attributions, Guidelines)

### By Category
- **Core Application**: 1 file (App.tsx)
- **Main Components**: 5 files
- **UI Library**: 47 files
- **System Components**: 1 file
- **Styles**: 1 file
- **Documentation**: 2 files

### Lines of Code (Approximate)
- **Total**: ~15,000 lines
- **Components**: ~12,000 lines
- **Styles**: ~190 lines
- **Documentation**: ~500 lines

---

## 🔑 Key Files to Understand First

### For Functionality
1. **App.tsx** - Start here to understand state management
2. **components/CodeEditor.tsx** - Language conversion logic
3. **components/LivePreview.tsx** - Edit mode and color picker
4. **components/ArtifactToolbar.tsx** - Toolbar controls

### For Styling
1. **styles/globals.css** - Theme system and variables
2. **components/ui/button.tsx** - Example of styled component

### For Architecture
1. **App.tsx** - Component composition
2. **components/ui/utils.ts** - Shared utilities

---

## 📦 Dependencies Used

### Production
- `react` - UI library
- `react-dom` - React DOM renderer
- `lucide-react` - Icon system (50+ icons used)
- `chart.js` - Chart rendering
- `sonner` - Toast notifications
- `@monaco-editor/react` - Code editor

### Development
- `typescript` - Type safety
- `tailwindcss` - Utility CSS
- `vite` - Build tool

---

## 🎯 Files You Must Copy

### Critical (App won't run without these)
```
✅ App.tsx
✅ styles/globals.css
✅ All 5 main components
✅ components/figma/ImageWithFallback.tsx
✅ components/ui/utils.ts
```

### Important (Features won't work without these)
```
✅ All components/ui/* files used by main components:
   - button.tsx
   - badge.tsx
   - dialog.tsx
   - dropdown-menu.tsx
   - select.tsx
   - tabs.tsx
   - textarea.tsx
   - label.tsx
   - alert.tsx
```

### Optional (Nice to have)
```
□ README.md
□ Attributions.md
□ guidelines/Guidelines.md
□ Other unused UI components
```

---

## 🔍 Import Graph

```
App.tsx
├── components/ArtifactToolbar.tsx
│   ├── components/ui/button.tsx
│   ├── components/ui/tabs.tsx
│   └── lucide-react
├── components/CodeEditor.tsx
│   ├── components/ui/button.tsx
│   ├── components/ui/dropdown-menu.tsx
│   ├── components/ui/select.tsx
│   ├── components/ui/label.tsx
│   ├── components/ui/dialog.tsx
│   └── @monaco-editor/react
├── components/LivePreview.tsx
│   ├── components/ui/badge.tsx
│   ├── components/ui/button.tsx
│   ├── components/ui/dialog.tsx
│   └── lucide-react
├── components/PromptPanel.tsx
│   ├── components/ui/button.tsx
│   ├── components/ui/textarea.tsx
│   ├── components/ui/badge.tsx
│   └── lucide-react
└── components/ValidationAlert.tsx
    ├── components/ui/alert.tsx
    └── lucide-react
```

---

## 📝 Notes

- All component files use TypeScript with React 18+ hooks
- Dark theme is the default (defined in globals.css)
- Tailwind v4.0 with inline theme configuration
- Monaco Editor loaded from CDN (no local files needed)
- Chart.js loaded dynamically in generated HTML
- All icons from `lucide-react` package

---

## ✅ Pre-Export Checklist

Before exporting to GitHub, verify:

- [ ] All 57 files identified
- [ ] File paths match structure
- [ ] Import statements use relative paths
- [ ] No absolute imports (except npm packages)
- [ ] TypeScript types are preserved
- [ ] CSS custom properties maintained
- [ ] Component props interfaces included

---

Generated: 2024
Last Updated: This session
Total Files: 57
