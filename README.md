# 🎨 AI Canvas Studio

An AI-powered Interactive Canvas UI that enables users to type natural language prompts and generate live artifacts such as websites, code snippets, charts, and reports. Built with React, TypeScript, and Tailwind CSS.

![AI Canvas Studio](https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop)

## ✨ Features

### Core Functionality
- **🤖 Natural Language Generation**: Type prompts in plain English to generate complete, production-ready code
- **📐 3-Panel Layout**: Clean interface with Prompt Input | Code Editor | Live Preview panels
- **🎭 Multiple Artifact Types**:
  - **Website**: Responsive web pages with modern layouts
  - **Chart**: Interactive data visualizations with Chart.js
  - **Documentation**: Professional test case documentation

### Code Editor Features
- **💻 Syntax Highlighting**: Monaco Editor integration for professional code editing
- **🌐 Language Conversion**: Convert code between 10+ programming languages (JavaScript, Python, Java, C++, etc.)
- **📋 Copy to Clipboard**: One-click code copying
- **📁 File Upload**: Import and edit existing documentation files

### Live Preview Features
- **📱 Responsive Viewports**: Test designs in Desktop, Tablet, and Mobile views
- **🔄 Live Updates**: Real-time preview as you edit code
- **🎨 Color Palette Editor**: Extract and customize colors from generated designs
- **✏️ Edit Mode**: Click any text element to change its color in real-time
- **⚡ Auto/Manual Refresh**: Toggle between live updates or manual refresh

### Additional Features
- **🧪 Test Case Generator**: Automatically generate comprehensive test scenarios from designs
- **⚠️ Validation Alerts**: Real-time feedback on code quality and fixes
- **📜 Prompt History**: Track and reuse previous prompts
- **🌙 Dark Theme**: Developer-friendly dark mode interface

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/ai-canvas-studio.git
cd ai-canvas-studio
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Start the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**
Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📁 Project Structure

```
ai-canvas-studio/
├── components/
│   ├── ArtifactToolbar.tsx      # Artifact type selector & toolbar
│   ├── CodeEditor.tsx           # Code editor with language conversion
│   ├── LivePreview.tsx          # Live preview with edit mode
│   ├── PromptPanel.tsx          # Prompt input and history
│   ├── ValidationAlert.tsx      # Validation feedback
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   └── ui/                      # ShadCN UI components
│       ├── accordion.tsx
│       ├── alert-dialog.tsx
│       ├── alert.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── dropdown-menu.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── select.tsx
│       ├── tabs.tsx
│       ├── textarea.tsx
│       └── ... (40+ more components)
├── styles/
│   └── globals.css              # Global styles & theme
├── App.tsx                      # Main application component
└── README.md                    # This file
```

## 🎯 Usage Guide

### Generating Artifacts

1. **Select Artifact Type**: Choose between Website, Chart, or Documentation
2. **Enter Prompt**: Type a natural language description (e.g., "Create a modern landing page with a hero section and cards")
3. **Generate**: Click the sparkle button or press Enter
4. **Preview & Edit**: View the live result and make manual edits if needed

### Using Edit Mode

1. Click the **Edit Mode** button (cursor icon) in the Live Preview toolbar
2. Click any text element in the preview
3. Use the floating color picker to select a new color
4. Click **Apply** to update the text color

### Language Conversion

1. Generate or write code in the Code Editor
2. Click the language dropdown in the editor toolbar
3. Select your target language (JavaScript, Python, Java, etc.)
4. Code is automatically converted

### Color Palette Customization

1. Click the **Color Palette** button (palette icon)
2. View all extracted colors from your design
3. Click any color swatch to change it
4. Colors update in real-time across the entire design

### Generating Test Cases

1. Generate a Website or Chart artifact
2. Click the **Test Case** button in the toolbar
3. Comprehensive test documentation is automatically created
4. Switch to Documentation tab to view and edit

## 🛠️ Tech Stack

- **Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS v4.0
- **UI Components**: ShadCN UI
- **Icons**: Lucide React
- **Code Editor**: Monaco Editor (VS Code engine)
- **Charts**: Chart.js with React wrapper
- **Build Tool**: Vite
- **Package Manager**: npm/yarn/pnpm

## 📦 Key Dependencies

```json
{
  "react": "^18.3.1",
  "lucide-react": "^0.554.0",
  "chart.js": "^4.4.0",
  "sonner": "^2.0.3",
  "@monaco-editor/react": "latest"
}
```

## 🎨 Customization

### Themes
Edit `/styles/globals.css` to customize colors, typography, and spacing:
- Light/Dark mode CSS variables
- Typography scale
- Color palette
- Border radius and spacing

### Components
All UI components are in `/components/ui/` and can be customized individually.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **ShadCN UI** for the beautiful component library
- **Lucide** for the icon system
- **Monaco Editor** for the code editing experience
- **Chart.js** for data visualization
- **Tailwind CSS** for utility-first styling

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/YOUR_USERNAME/ai-canvas-studio](https://github.com/YOUR_USERNAME/ai-canvas-studio)

---

Built with ❤️ using Figma Make and AI-powered engineering
