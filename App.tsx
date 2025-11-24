import { useState } from 'react';
import { Code2, BarChart3, FileText } from 'lucide-react';
import { ArtifactToolbar } from './components/ArtifactToolbar';
import { ValidationAlert } from './components/ValidationAlert';
import { PromptPanel } from './components/PromptPanel';
import { CodeEditor } from './components/CodeEditor';
import { LivePreview } from './components/LivePreview';

export type ArtifactType = 'web' | 'chart' | 'documentation';

export interface ValidationIssue {
  type: 'warning' | 'error' | 'fix';
  message: 'string';
}

export default function App() {
  const [artifactType, setArtifactType] = useState<ArtifactType>('web');
  const [prompt, setPrompt] = useState('');
  const [code, setCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [validationIssues, setValidationIssues] = useState<ValidationIssue[]>([]);
  const [promptHistory, setPromptHistory] = useState<string[]>([]);
  const [lastGeneratedArtifactType, setLastGeneratedArtifactType] = useState<ArtifactType | null>(null);
  const [lastGeneratedPrompt, setLastGeneratedPrompt] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setPromptHistory(prev => [prompt, ...prev]);
    
    // Simulate AI generation
    setTimeout(() => {
      const generatedCode = generateArtifact(prompt, artifactType);
      setCode(generatedCode.code);
      setValidationIssues(generatedCode.validations);
      setIsGenerating(false);
      setLastGeneratedArtifactType(artifactType);
      setLastGeneratedPrompt(prompt);
    }, 1500);
  };

  const handleRun = () => {
    // Live preview updates automatically, but this could trigger validation
    const issues = validateCode(code, artifactType);
    setValidationIssues(issues);
  };

  const handleGenerateTestCase = () => {
    if (!code) return;
    
    setIsGenerating(true);
    
    setTimeout(() => {
      const testCase = generateTestCaseDocumentation(
        lastGeneratedPrompt || prompt,
        lastGeneratedArtifactType || artifactType,
        code
      );
      
      // Switch to documentation tab and set the test case code
      setArtifactType('documentation');
      setCode(testCase.code);
      setValidationIssues(testCase.validations);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg">AI Canvas Studio</h1>
                <p className="text-xs text-zinc-400">Natural Language → Live Artifacts</p>
              </div>
            </div>
            
            <ArtifactToolbar
              artifactType={artifactType}
              onArtifactTypeChange={setArtifactType}
              onGenerate={handleGenerate}
              onRun={handleRun}
              isGenerating={isGenerating}
              onGenerateTestCase={handleGenerateTestCase}
            />
          </div>
        </div>
      </header>

      {/* Validation Alerts */}
      {validationIssues.length > 0 && (
        <div className="px-6 pt-4">
          <ValidationAlert issues={validationIssues} onDismiss={() => setValidationIssues([])} />
        </div>
      )}

      {/* Main 3-Panel Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 h-[calc(100vh-8rem)] gap-4 p-6">
        {/* Panel 1: Prompt Input */}
        <div className="lg:col-span-3 flex flex-col">
          <PromptPanel
            prompt={prompt}
            onPromptChange={setPrompt}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
            promptHistory={promptHistory}
            artifactType={artifactType}
          />
        </div>

        {/* Panel 2: Code Editor */}
        <div className="lg:col-span-5 flex flex-col">
          <CodeEditor
            code={code}
            onCodeChange={setCode}
            artifactType={artifactType}
            currentPrompt={prompt}
          />
        </div>

        {/* Panel 3: Live Preview */}
        <div className="lg:col-span-4 flex flex-col">
          <LivePreview
            code={code}
            artifactType={artifactType}
          />
        </div>
      </div>
    </div>
  );
}

// Mock AI generation function
function generateArtifact(prompt: string, type: ArtifactType): { code: string; validations: ValidationIssue[] } {
  const validations: ValidationIssue[] = [];
  
  if (type === 'web') {
    const hasForm = prompt.toLowerCase().includes('form') || prompt.toLowerCase().includes('input');
    const hasButton = prompt.toLowerCase().includes('button');
    const hasCard = prompt.toLowerCase().includes('card');
    const hasNav = prompt.toLowerCase().includes('nav') || prompt.toLowerCase().includes('menu');
    const hasHero = prompt.toLowerCase().includes('hero') || prompt.toLowerCase().includes('landing');
    
    let html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${prompt || 'AI Generated Page'}</title>
  <style>
    * { 
      margin: 0; 
      padding: 0; 
      box-sizing: border-box; 
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      overflow: hidden;
    }`;

    if (hasNav) {
      html += `
    
    /* Navigation Styles */
    nav {
      background: #2d3748;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    
    .logo {
      font-size: 1.5rem;
      font-weight: bold;
      color: #667eea;
    }
    
    .nav-links {
      display: flex;
      gap: 2rem;
      list-style: none;
    }
    
    .nav-links a {
      color: #e2e8f0;
      text-decoration: none;
      transition: color 0.3s;
    }
    
    .nav-links a:hover {
      color: #667eea;
    }
    
    .menu-toggle {
      display: none;
      background: none;
      border: none;
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
    }
    
    @media (max-width: 768px) {
      .nav-links {
        display: none;
        width: 100%;
        flex-direction: column;
        gap: 1rem;
      }
      
      .nav-links.active {
        display: flex;
      }
      
      .menu-toggle {
        display: block;
      }
    }`;
    }

    if (hasHero) {
      html += `
    
    /* Hero Section Styles */
    .hero {
      padding: 4rem 2rem;
      text-align: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .hero h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
      line-height: 1.2;
    }
    
    .hero p {
      font-size: 1.25rem;
      margin-bottom: 2rem;
      opacity: 0.95;
    }
    
    .hero-cta {
      display: inline-flex;
      gap: 1rem;
      flex-wrap: wrap;
      justify-content: center;
    }
    
    @media (max-width: 768px) {
      .hero h1 {
        font-size: 2rem;
      }
      
      .hero p {
        font-size: 1rem;
      }
      
      .hero {
        padding: 3rem 1.5rem;
      }
    }`;
    }

    html += `
    
    /* Content Area */
    .content {
      padding: 3rem 2rem;
    }
    
    h1, h2 {
      color: #2d3748;
      margin-bottom: 1rem;
    }
    
    h1 { font-size: 2.5rem; }
    h2 { font-size: 2rem; }
    
    p {
      color: #4a5568;
      line-height: 1.8;
      margin-bottom: 1.5rem;
    }`;

    if (hasCard) {
      html += `
    
    /* Card Grid Styles */
    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2rem;
      margin: 2rem 0;
    }
    
    .card {
      background: #f7fafc;
      border-radius: 12px;
      padding: 2rem;
      border: 2px solid #e2e8f0;
      transition: all 0.3s ease;
    }
    
    .card:hover {
      border-color: #667eea;
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(102, 126, 234, 0.2);
    }
    
    .card h3 {
      color: #2d3748;
      margin-bottom: 0.75rem;
      font-size: 1.5rem;
    }
    
    .card p {
      font-size: 0.95rem;
      margin-bottom: 0;
    }
    
    .card-icon {
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }`;
    }

    if (hasForm || hasButton) {
      html += `
    
    /* Form Styles */
    .form-container {
      max-width: 600px;
      margin: 2rem auto;
    }
    
    .form-group {
      margin-bottom: 1.5rem;
    }
    
    label {
      display: block;
      color: #2d3748;
      margin-bottom: 0.5rem;
      font-weight: 600;
    }
    
    input, textarea, select {
      width: 100%;
      padding: 0.875rem;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s;
      font-family: inherit;
    }
    
    input:focus, textarea:focus, select:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    button, .btn {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 0.875rem 2rem;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      display: inline-block;
      text-decoration: none;
    }
    
    button:hover, .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px rgba(102, 126, 234, 0.4);
    }
    
    button:active, .btn:active {
      transform: translateY(0);
    }
    
    .btn-secondary {
      background: white;
      color: #667eea;
      border: 2px solid #667eea;
    }
    
    .btn-secondary:hover {
      background: #667eea;
      color: white;
    }`;
    }

    html += `
    
    /* Responsive Utilities */
    @media (max-width: 768px) {
      .content {
        padding: 2rem 1.5rem;
      }
      
      h1 { font-size: 2rem; }
      h2 { font-size: 1.5rem; }
    }
    
    @media (max-width: 480px) {
      body {
        padding: 10px;
      }
      
      .content {
        padding: 1.5rem 1rem;
      }
      
      h1 { font-size: 1.75rem; }
      h2 { font-size: 1.25rem; }
    }
  </style>
</head>
<body>
  <div class="container">`;

    if (hasNav) {
      html += `
    <nav>
      <div class="logo">✨ MyApp</div>
      <button class="menu-toggle" onclick="toggleMenu()">☰</button>
      <ul class="nav-links" id="navLinks">
        <li><a href="#home">Home</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>`;
    }

    if (hasHero) {
      html += `
    <section class="hero">
      <h1>Welcome to the Future</h1>
      <p>AI-generated, responsive, and ready to customize</p>
      <div class="hero-cta">
        <a href="#" class="btn">Get Started</a>
        <a href="#" class="btn btn-secondary">Learn More</a>
      </div>
    </section>`;
    }

    html += `
    <div class="content">
      <h1>${prompt || 'AI Generated Website'}</h1>
      <p>This responsive page was generated from your natural language prompt. Try resizing your browser window or switching viewport sizes to see it adapt!</p>`;

    if (hasCard) {
      html += `
      
      <div class="card-grid">
        <div class="card">
          <div class="card-icon">🚀</div>
          <h3>Fast Performance</h3>
          <p>Optimized for speed and efficiency across all devices and screen sizes.</p>
        </div>
        <div class="card">
          <div class="card-icon">📱</div>
          <h3>Fully Responsive</h3>
          <p>Looks great on desktop, tablet, and mobile. Adaptive layouts for every screen.</p>
        </div>
        <div class="card">
          <div class="card-icon">🎨</div>
          <h3>Modern Design</h3>
          <p>Clean, accessible interface with smooth animations and interactions.</p>
        </div>
      </div>`;
    }

    if (hasForm) {
      html += `
      
      <div class="form-container">
        <h2>Get In Touch</h2>
        <form id="mainForm" onsubmit="handleSubmit(event)">
          <div class="form-group">
            <label for="name">Full Name *</label>
            <input type="text" id="name" placeholder="John Doe" required>
          </div>
          <div class="form-group">
            <label for="email">Email Address *</label>
            <input type="email" id="email" placeholder="john@example.com" required>
          </div>
          <div class="form-group">
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" placeholder="+1 (555) 123-4567">
          </div>
          <div class="form-group">
            <label for="message">Your Message *</label>
            <textarea id="message" rows="5" placeholder="Tell us what you need..." required></textarea>
          </div>
          <button type="submit">Send Message</button>
        </form>
      </div>`;
    } else if (hasButton) {
      html += `
      
      <button onclick="handleClick()">Click Me!</button>
      <button class="btn-secondary" onclick="handleClick()">Secondary Action</button>`;
    }

    html += `
    </div>
  </div>
  
  <script>
    function toggleMenu() {
      const navLinks = document.getElementById('navLinks');
      navLinks.classList.toggle('active');
    }
    
    function handleClick() {
      alert('Button clicked! This is AI-generated interactive code.');
    }
    
    function handleSubmit(event) {
      event.preventDefault();
      alert('Form submitted! In production, this would send data to a server.');
      event.target.reset();
    }
  </script>
</body>
</html>`;

    validations.push({
      type: 'fix',
      message: 'Added mobile-responsive layout with breakpoints at 768px and 480px'
    });
    
    validations.push({
      type: 'fix',
      message: 'Included viewport meta tag for proper mobile rendering'
    });

    return { code: html, validations };
    
  } else if (type === 'chart') {
    validations.push({
      type: 'fix',
      message: 'Generated responsive chart with mobile-optimized legend'
    });
    
    const chartTypes = ['bar', 'line', 'doughnut', 'radar'];
    const selectedChart = prompt.toLowerCase().includes('line') ? 'line' :
                         prompt.toLowerCase().includes('pie') || prompt.toLowerCase().includes('doughnut') ? 'doughnut' :
                         prompt.toLowerCase().includes('radar') ? 'radar' : 'bar';
    
    return {
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AI Chart Visualization Panel</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.js"></script>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      padding: 1.5rem;
      min-height: 100vh;
    }
    
    .container {
      max-width: 1400px;
      margin: 0 auto;
    }
    
    .header {
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #1e293b;
    }
    
    .header h1 {
      font-size: 1.75rem;
      color: #60a5fa;
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    
    .ai-badge {
      background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 6px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .status-message {
      background: #1e293b;
      border-left: 4px solid #8b5cf6;
      padding: 1rem;
      border-radius: 8px;
      margin-bottom: 2rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    
    .status-icon {
      font-size: 1.25rem;
    }
    
    .status-text {
      color: #cbd5e1;
      font-size: 0.95rem;
    }
    
    .main-grid {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    
    .chart-section {
      background: #1e293b;
      border-radius: 12px;
      padding: 1.5rem;
      border: 1px solid #334155;
    }
    
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }
    
    .section-title {
      font-size: 1.1rem;
      color: #60a5fa;
      font-weight: 600;
    }
    
    .chart-type-tabs {
      display: flex;
      gap: 0.5rem;
      background: #0f172a;
      padding: 0.25rem;
      border-radius: 8px;
    }
    
    .chart-type-tab {
      padding: 0.5rem 1rem;
      border: none;
      background: transparent;
      color: #94a3b8;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.875rem;
      font-weight: 500;
      transition: all 0.2s;
    }
    
    .chart-type-tab:hover {
      color: #e2e8f0;
      background: #1e293b;
    }
    
    .chart-type-tab.active {
      background: #8b5cf6;
      color: white;
    }
    
    .chart-container {
      background: #0f172a;
      border-radius: 8px;
      padding: 1.5rem;
      height: 400px;
      position: relative;
    }
    
    canvas {
      max-height: 100% !important;
    }
    
    .dataset-section {
      background: #1e293b;
      border-radius: 12px;
      padding: 1.5rem;
      border: 1px solid #334155;
    }
    
    .dataset-editor {
      margin-top: 1rem;
    }
    
    .dataset-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
    }
    
    .input-group {
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
    }
    
    .input-label {
      font-size: 0.75rem;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
    }
    
    input[type="text"],
    input[type="number"] {
      background: #0f172a;
      border: 1px solid #334155;
      color: #e2e8f0;
      padding: 0.625rem;
      border-radius: 6px;
      font-size: 0.875rem;
      transition: all 0.2s;
    }
    
    input:focus {
      outline: none;
      border-color: #8b5cf6;
      box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
    }
    
    .add-data-btn {
      width: 100%;
      padding: 0.625rem;
      background: #0f172a;
      border: 1px dashed #334155;
      color: #94a3b8;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.875rem;
      margin-top: 0.5rem;
      transition: all 0.2s;
    }
    
    .add-data-btn:hover {
      border-color: #8b5cf6;
      color: #8b5cf6;
      background: rgba(139, 92, 246, 0.05);
    }
    
    .actions {
      display: flex;
      gap: 0.75rem;
      margin-top: 1.5rem;
    }
    
    .btn {
      flex: 1;
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }
    
    .btn-primary {
      background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
      color: white;
    }
    
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(139, 92, 246, 0.3);
    }
    
    .btn-secondary {
      background: #334155;
      color: #e2e8f0;
    }
    
    .btn-secondary:hover {
      background: #475569;
    }
    
    .legend-container {
      background: #1e293b;
      border-radius: 12px;
      padding: 1.5rem;
      border: 1px solid #334155;
    }
    
    .legend-items {
      display: grid;
      gap: 0.75rem;
      margin-top: 1rem;
    }
    
    .legend-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.625rem;
      background: #0f172a;
      border-radius: 6px;
    }
    
    .legend-color {
      width: 16px;
      height: 16px;
      border-radius: 4px;
    }
    
    .legend-label {
      flex: 1;
      font-size: 0.875rem;
      color: #cbd5e1;
    }
    
    .legend-value {
      font-weight: 600;
      color: #60a5fa;
    }
    
    /* Responsive Design */
    @media (max-width: 1024px) {
      .main-grid {
        grid-template-columns: 1fr;
      }
      
      .chart-container {
        height: 350px;
      }
    }
    
    @media (max-width: 768px) {
      body {
        padding: 1rem;
      }
      
      .header h1 {
        font-size: 1.5rem;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }
      
      .chart-type-tabs {
        flex-wrap: wrap;
      }
      
      .chart-container {
        height: 300px;
        padding: 1rem;
      }
      
      .dataset-row {
        grid-template-columns: 1fr;
      }
      
      .actions {
        flex-direction: column;
      }
    }
    
    @media (max-width: 480px) {
      .status-message {
        flex-direction: column;
        text-align: center;
      }
      
      .chart-type-tabs {
        width: 100%;
      }
      
      .chart-type-tab {
        flex: 1;
        padding: 0.5rem 0.5rem;
        font-size: 0.75rem;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>
        <span>📊 Data Visualization Panel</span>
        <span class="ai-badge">AI Powered</span>
      </h1>
    </div>
    
    <div class="status-message">
      <span class="status-icon">✨</span>
      <span class="status-text">AI generated this chart from your prompt: "${prompt || 'Create an interactive data visualization'}"</span>
    </div>
    
    <div class="main-grid">
      <!-- Chart Preview Section -->
      <div class="chart-section">
        <div class="section-header">
          <h2 class="section-title">Chart Preview</h2>
          <div class="chart-type-tabs">
            <button class="chart-type-tab active" data-type="bar" onclick="changeChartType('bar')">Bar</button>
            <button class="chart-type-tab" data-type="line" onclick="changeChartType('line')">Line</button>
            <button class="chart-type-tab" data-type="pie" onclick="changeChartType('pie')">Pie</button>
            <button class="chart-type-tab" data-type="radar" onclick="changeChartType('radar')">Radar</button>
          </div>
        </div>
        <div class="chart-container">
          <canvas id="mainChart"></canvas>
        </div>
      </div>
      
      <!-- Dataset Editor Section -->
      <div class="dataset-section">
        <h2 class="section-title">Dataset Editor</h2>
        <div class="dataset-editor" id="datasetEditor">
          <!-- Dataset inputs will be generated here -->
        </div>
        <button class="add-data-btn" onclick="addDataPoint()">+ Add Data Point</button>
        
        <div class="actions">
          <button class="btn btn-primary" onclick="updateChart()">
            <span>▶</span>
            <span>Run / Refresh</span>
          </button>
          <button class="btn btn-secondary" onclick="resetData()">Reset</button>
        </div>
      </div>
    </div>
    
    <!-- Legend Section -->
    <div class="legend-container">
      <h2 class="section-title">Chart Legend</h2>
      <div class="legend-items" id="legendItems">
        <!-- Legend items will be generated here -->
      </div>
    </div>
  </div>
  
  <script>
    let chartInstance = null;
    let currentChartType = 'bar';
    
    // Initial dataset
    let chartData = {
      labels: ['January', 'February', 'March', 'April', 'May', 'June'],
      values: [65, 59, 80, 81, 56, 55]
    };
    
    const colors = [
      { bg: 'rgba(139, 92, 246, 0.8)', border: 'rgba(139, 92, 246, 1)' },
      { bg: 'rgba(236, 72, 153, 0.8)', border: 'rgba(236, 72, 153, 1)' },
      { bg: 'rgba(96, 165, 250, 0.8)', border: 'rgba(96, 165, 250, 1)' },
      { bg: 'rgba(34, 197, 94, 0.8)', border: 'rgba(34, 197, 94, 1)' },
      { bg: 'rgba(251, 191, 36, 0.8)', border: 'rgba(251, 191, 36, 1)' },
      { bg: 'rgba(248, 113, 113, 0.8)', border: 'rgba(248, 113, 113, 1)' }
    ];
    
    function initChart() {
      const ctx = document.getElementById('mainChart').getContext('2d');
      
      chartInstance = new Chart(ctx, {
        type: currentChartType,
        data: {
          labels: chartData.labels,
          datasets: [{
            label: 'Sample Data',
            data: chartData.values,
            backgroundColor: currentChartType === 'pie' ? colors.map(c => c.bg) : 'rgba(139, 92, 246, 0.8)',
            borderColor: currentChartType === 'pie' ? colors.map(c => c.border) : 'rgba(139, 92, 246, 1)',
            borderWidth: 2,
            tension: 0.4,
            fill: currentChartType === 'line'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              display: currentChartType === 'pie',
              labels: {
                color: '#e2e8f0',
                padding: 15,
                font: { size: window.innerWidth < 768 ? 10 : 12 }
              },
              position: window.innerWidth < 768 ? 'bottom' : 'top'
            },
            tooltip: {
              enabled: true,
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              titleColor: '#60a5fa',
              bodyColor: '#e2e8f0',
              borderColor: 'rgba(139, 92, 246, 0.5)',
              borderWidth: 1,
              padding: 12,
              displayColors: true,
              callbacks: {
                label: function(context) {
                  let label = context.dataset.label || '';
                  if (label) {
                    label += ': ';
                  }
                  label += context.parsed.y !== undefined ? context.parsed.y : context.parsed;
                  return label + ' units';
                }
              }
            }
          },
          scales: currentChartType !== 'pie' && currentChartType !== 'radar' ? {
            y: {
              beginAtZero: true,
              ticks: {
                color: '#94a3b8',
                font: { size: window.innerWidth < 768 ? 9 : 11 }
              },
              grid: { color: 'rgba(51, 65, 85, 0.3)' }
            },
            x: {
              ticks: {
                color: '#94a3b8',
                font: { size: window.innerWidth < 768 ? 9 : 11 }
              },
              grid: { color: 'rgba(51, 65, 85, 0.3)' }
            }
          } : currentChartType === 'radar' ? {
            r: {
              ticks: { color: '#94a3b8' },
              grid: { color: 'rgba(51, 65, 85, 0.3)' },
              pointLabels: { color: '#94a3b8' }
            }
          } : {}
        }
      });
      
      renderDatasetEditor();
      renderLegend();
    }
    
    function changeChartType(type) {
      currentChartType = type;
      
      // Update tab active state
      document.querySelectorAll('.chart-type-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.type === type) {
          tab.classList.add('active');
        }
      });
      
      updateChart();
    }
    
    function renderDatasetEditor() {
      const editor = document.getElementById('datasetEditor');
      editor.innerHTML = '';
      
      chartData.labels.forEach((label, index) => {
        const row = document.createElement('div');
        row.className = 'dataset-row';
        row.innerHTML = \`
          <div class="input-group">
            <label class="input-label">Label</label>
            <input type="text" value="\${label}" onchange="updateLabel(\${index}, this.value)">
          </div>
          <div class="input-group">
            <label class="input-label">Value</label>
            <input type="number" value="\${chartData.values[index]}" onchange="updateValue(\${index}, this.value)">
          </div>
        \`;
        editor.appendChild(row);
      });
    }
    
    function renderLegend() {
      const legend = document.getElementById('legendItems');
      legend.innerHTML = '';
      
      chartData.labels.forEach((label, index) => {
        const item = document.createElement('div');
        item.className = 'legend-item';
        item.innerHTML = \`
          <div class="legend-color" style="background: \${colors[index % colors.length].bg}"></div>
          <span class="legend-label">\${label}</span>
          <span class="legend-value">\${chartData.values[index]}</span>
        \`;
        legend.appendChild(item);
      });
    }
    
    function updateLabel(index, value) {
      chartData.labels[index] = value;
    }
    
    function updateValue(index, value) {
      chartData.values[index] = parseFloat(value) || 0;
    }
    
    function updateChart() {
      if (chartInstance) {
        chartInstance.destroy();
      }
      initChart();
    }
    
    function addDataPoint() {
      chartData.labels.push('New Label');
      chartData.values.push(0);
      renderDatasetEditor();
      renderLegend();
    }
    
    function resetData() {
      chartData = {
        labels: ['January', 'February', 'March', 'April', 'May', 'June'],
        values: [65, 59, 80, 81, 56, 55]
      };
      updateChart();
    }
    
    // Initialize on load
    window.addEventListener('load', initChart);
    
    // Handle resize
    window.addEventListener('resize', () => {
      if (chartInstance) {
        chartInstance.resize();
      }
    });
  </script>
</body>
</html>`,
      validations
    };
  } else {
    // Documentation type with test cases
    validations.push({
      type: 'fix',
      message: 'Generated comprehensive test case documentation with responsive layout'
    });
    
    return {
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Test Case Documentation - ${prompt}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      padding: 2rem;
      line-height: 1.6;
    }
    
    .documentation {
      max-width: 1200px;
      margin: 0 auto;
      background: #1e293b;
      padding: 3rem;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      border-radius: 12px;
      border: 1px solid #334155;
    }
    
    .doc-header {
      border-bottom: 3px solid #8b5cf6;
      padding-bottom: 2rem;
      margin-bottom: 2rem;
    }
    
    .doc-logo {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      margin-bottom: 1rem;
    }
    
    h1 {
      font-size: 2.5rem;
      color: #1a202c;
      margin-bottom: 0.75rem;
      line-height: 1.3;
    }
    
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 2rem;
      color: #718096;
      font-size: 0.95rem;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      margin-top: 1rem;
    }
    
    .meta-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .meta-item strong {
      color: #4a5568;
    }
    
    h2 {
      font-size: 1.875rem;
      color: #2d3748;
      margin-top: 2.5rem;
      margin-bottom: 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #e2e8f0;
    }
    
    h3 {
      font-size: 1.375rem;
      color: #4a5568;
      margin-top: 2rem;
      margin-bottom: 0.75rem;
    }
    
    p {
      margin-bottom: 1.25rem;
      text-align: justify;
    }
    
    .executive-summary {
      background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
      padding: 2rem;
      border-radius: 8px;
      border-left: 5px solid #667eea;
      margin: 2rem 0;
    }
    
    .executive-summary h2 {
      margin-top: 0;
      border: none;
    }
    
    .highlight {
      background: #fff3cd;
      padding: 1.5rem;
      border-left: 5px solid #ffc107;
      margin: 2rem 0;
      border-radius: 4px;
    }
    
    .highlight strong {
      color: #856404;
      display: block;
      margin-bottom: 0.5rem;
    }
    
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin: 2rem 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 0.95rem;
    }
    
    .data-table th,
    .data-table td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }
    
    .data-table th {
      background: #f7fafc;
      color: #2d3748;
      font-weight: 600;
      text-transform: uppercase;
      font-size: 0.8rem;
      letter-spacing: 0.5px;
    }
    
    .data-table tbody tr:hover {
      background: #f7fafc;
    }
    
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin: 2rem 0;
    }
    
    .metric-card {
      background: #f7fafc;
      padding: 1.5rem;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      text-align: center;
    }
    
    .metric-value {
      font-size: 2.5rem;
      font-weight: bold;
      color: #3182ce;
      display: block;
      margin-bottom: 0.5rem;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    .metric-label {
      color: #718096;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    .metric-change {
      font-size: 0.875rem;
      margin-top: 0.5rem;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    .metric-change.positive { color: #38a169; }
    .metric-change.negative { color: #e53e3e; }
    
    .recommendations {
      background: #e6fffa;
      padding: 2rem;
      border-radius: 8px;
      border-left: 5px solid #38b2ac;
      margin: 2rem 0;
    }
    
    .recommendations ul {
      margin-left: 1.5rem;
      margin-top: 1rem;
    }
    
    .recommendations li {
      margin-bottom: 0.75rem;
    }
    
    .footer {
      margin-top: 3rem;
      padding-top: 2rem;
      border-top: 2px solid #e2e8f0;
      font-size: 0.875rem;
      color: #718096;
      text-align: center;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    /* Responsive Design */
    @media print {
      body {
        padding: 0;
        background: white;
      }
      
      .report {
        box-shadow: none;
        padding: 1.5rem;
      }
    }
    
    @media (max-width: 768px) {
      body {
        padding: 1rem;
      }
      
      .report {
        padding: 2rem 1.5rem;
      }
      
      h1 {
        font-size: 1.875rem;
      }
      
      h2 {
        font-size: 1.5rem;
      }
      
      h3 {
        font-size: 1.25rem;
      }
      
      .meta {
        flex-direction: column;
        gap: 0.5rem;
      }
      
      .data-table {
        font-size: 0.85rem;
      }
      
      .data-table th,
      .data-table td {
        padding: 0.75rem 0.5rem;
      }
      
      .metrics-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
      }
      
      .metric-value {
        font-size: 2rem;
      }
    }
    
    @media (max-width: 480px) {
      .report {
        padding: 1.5rem 1rem;
      }
      
      h1 {
        font-size: 1.5rem;
      }
      
      h2 {
        font-size: 1.25rem;
      }
      
      .metrics-grid {
        grid-template-columns: 1fr;
      }
      
      .data-table {
        font-size: 0.75rem;
      }
      
      .executive-summary,
      .highlight,
      .recommendations {
        padding: 1.25rem;
      }
    }
  </style>
</head>
<body>
  <div class="report">
    <div class="report-header">
      <div class="report-logo">📄</div>
      <h1>${prompt || 'Comprehensive Business Analysis Report'}</h1>
      <div class="meta">
        <div class="meta-item">
          <strong>Date:</strong>
          <span>${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <div class="meta-item">
          <strong>Report ID:</strong>
          <span>RPT-${Math.floor(Math.random() * 10000)}</span>
        </div>
        <div class="meta-item">
          <strong>Status:</strong>
          <span>AI-Generated</span>
        </div>
      </div>
    </div>
    
    <div class="executive-summary">
      <h2>Executive Summary</h2>
      <p>
        This comprehensive report was automatically generated using advanced AI technology based on your specific prompt requirements. The analysis incorporates industry best practices and data-driven insights to provide actionable recommendations.
      </p>
      <p>
        Our findings indicate strong performance across key metrics with significant opportunities for optimization and growth in targeted areas. The responsive design ensures readability across all devices.
      </p>
    </div>
    
    <div class="metrics-grid">
      <div class="metric-card">
        <span class="metric-value">$2.4M</span>
        <span class="metric-label">Total Revenue</span>
        <div class="metric-change positive">↑ 18.5% YoY</div>
      </div>
      <div class="metric-card">
        <span class="metric-value">89.2%</span>
        <span class="metric-label">Success Rate</span>
        <div class="metric-change positive">↑ 5.3%</div>
      </div>
      <div class="metric-card">
        <span class="metric-value">12,847</span>
        <span class="metric-label">Active Users</span>
        <div class="metric-change positive">↑ 23.7%</div>
      </div>
      <div class="metric-card">
        <span class="metric-value">4.7</span>
        <span class="metric-label">Satisfaction Score</span>
        <div class="metric-change positive">↑ 0.4</div>
      </div>
    </div>
    
    <h2>Detailed Analysis</h2>
    
    <h3>Performance Overview</h3>
    <p>
      The analysis period demonstrates consistent growth across all major performance indicators. Revenue streams have diversified successfully, with a 18.5% year-over-year increase driven primarily by organic growth and strategic market expansion initiatives.
    </p>
    
    <table class="data-table">
      <thead>
        <tr>
          <th>Quarter</th>
          <th>Revenue</th>
          <th>Growth Rate</th>
          <th>Market Share</th>
          <th>Customer Satisfaction</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Q1 2024</td>
          <td>$542,000</td>
          <td>+12.3%</td>
          <td>8.2%</td>
          <td>4.5/5.0</td>
        </tr>
        <tr>
          <td>Q2 2024</td>
          <td>$598,000</td>
          <td>+15.7%</td>
          <td>8.9%</td>
          <td>4.6/5.0</td>
        </tr>
        <tr>
          <td>Q3 2024</td>
          <td>$624,000</td>
          <td>+18.2%</td>
          <td>9.4%</td>
          <td>4.7/5.0</td>
        </tr>
        <tr>
          <td>Q4 2024</td>
          <td>$636,000</td>
          <td>+21.1%</td>
          <td>10.1%</td>
          <td>4.8/5.0</td>
        </tr>
      </tbody>
    </table>
    
    <div class="highlight">
      <strong>⚠️ Key Insight</strong>
      The data reveals a consistent upward trajectory in customer acquisition and retention metrics, suggesting effective market positioning and product-market fit. However, operational efficiency improvements are recommended to maintain sustainable growth rates.
    </div>
    
    <h3>Market Trends</h3>
    <p>
      Current market analysis indicates favorable conditions for continued expansion. Competitive landscape assessment shows opportunities in emerging segments with projected growth rates of 25-30% over the next fiscal year.
    </p>
    
    <h2>Findings & Observations</h2>
    <p>
      Based on comprehensive data analysis and market research, several critical findings have emerged:
    </p>
    <p>
      <strong>Positive Indicators:</strong> Customer retention rates have improved significantly, demonstrating strong brand loyalty and product satisfaction. The expansion into adjacent markets has exceeded initial projections, contributing 23% of new revenue streams.
    </p>
    <p>
      <strong>Areas for Improvement:</strong> Operational costs have increased at a rate slightly above projected targets, suggesting potential optimization opportunities in supply chain and resource allocation processes.
    </p>
    
    <div class="recommendations">
      <h3 style="margin-top: 0;">Strategic Recommendations</h3>
      <ul>
        <li><strong>Scale Core Operations:</strong> Invest in automation and process optimization to reduce operational overhead by 15-20% while maintaining service quality.</li>
        <li><strong>Market Expansion:</strong> Accelerate entry into high-growth segments identified in market analysis with projected ROI of 180% over 24 months.</li>
        <li><strong>Technology Investment:</strong> Allocate resources to AI and machine learning capabilities to enhance product differentiation and operational efficiency.</li>
        <li><strong>Customer Experience:</strong> Implement enhanced feedback loops and personalization features to maintain high satisfaction scores above 4.7.</li>
        <li><strong>Risk Mitigation:</strong> Develop contingency plans for identified market volatility scenarios with particular focus on supply chain resilience.</li>
      </ul>
    </div>
    
    <h2>Conclusion</h2>
    <p>
      The analysis demonstrates strong overall performance with clear pathways for sustainable growth. Implementation of recommended strategies, coupled with continued focus on operational excellence, positions the organization favorably for achieving ambitious targets in the upcoming fiscal period.
    </p>
    <p>
      This AI-generated report provides a foundation for informed decision-making. Stakeholders are encouraged to review detailed appendices and supplementary data for comprehensive understanding of underlying assumptions and methodologies.
    </p>
    
    <div class="footer">
      <p>This report was automatically generated by AI Canvas Studio</p>
      <p>Confidential • For Internal Use Only • Generated on ${new Date().toLocaleDateString()}</p>
    </div>
  </div>
  
  <script>
    // Print functionality
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        window.print();
      }
    });
  </script>
</body>
</html>`,
      validations
    };
  }
}

function validateCode(code: string, type: ArtifactType): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  
  if (!code.trim()) {
    issues.push({
      type: 'warning',
      message: 'No code to validate. Generate an artifact first.'
    });
    return issues;
  }
  
  if (!code.includes('<!DOCTYPE html>')) {
    issues.push({
      type: 'warning',
      message: 'Missing DOCTYPE declaration'
    });
  }
  
  if (!code.includes('viewport')) {
    issues.push({
      type: 'warning',
      message: 'Missing viewport meta tag for responsive design'
    });
  }
  
  return issues;
}

function generateTestCaseDocumentation(prompt: string, artifactType: ArtifactType, code: string): { code: string; validations: ValidationIssue[] } {
  const validations: ValidationIssue[] = [];
  
  // Documentation type with test cases
  validations.push({
    type: 'fix',
    message: 'Generated comprehensive test case documentation with responsive layout'
  });
  
  return {
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Test Case Documentation - ${prompt}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      padding: 2rem;
      line-height: 1.6;
    }
    
    .documentation {
      max-width: 1200px;
      margin: 0 auto;
      background: #1e293b;
      padding: 3rem;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      border-radius: 12px;
      border: 1px solid #334155;
    }
    
    .doc-header {
      border-bottom: 3px solid #8b5cf6;
      padding-bottom: 2rem;
      margin-bottom: 2rem;
    }
    
    .doc-logo {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      margin-bottom: 1rem;
    }
    
    h1 {
      font-size: 2.5rem;
      color: #1a202c;
      margin-bottom: 0.75rem;
      line-height: 1.3;
    }
    
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 2rem;
      color: #718096;
      font-size: 0.95rem;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      margin-top: 1rem;
    }
    
    .meta-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .meta-item strong {
      color: #4a5568;
    }
    
    h2 {
      font-size: 1.875rem;
      color: #2d3748;
      margin-top: 2.5rem;
      margin-bottom: 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #e2e8f0;
    }
    
    h3 {
      font-size: 1.375rem;
      color: #4a5568;
      margin-top: 2rem;
      margin-bottom: 0.75rem;
    }
    
    p {
      margin-bottom: 1.25rem;
      text-align: justify;
    }
    
    .executive-summary {
      background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
      padding: 2rem;
      border-radius: 8px;
      border-left: 5px solid #667eea;
      margin: 2rem 0;
    }
    
    .executive-summary h2 {
      margin-top: 0;
      border: none;
    }
    
    .highlight {
      background: #fff3cd;
      padding: 1.5rem;
      border-left: 5px solid #ffc107;
      margin: 2rem 0;
      border-radius: 4px;
    }
    
    .highlight strong {
      color: #856404;
      display: block;
      margin-bottom: 0.5rem;
    }
    
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin: 2rem 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 0.95rem;
    }
    
    .data-table th,
    .data-table td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }
    
    .data-table th {
      background: #f7fafc;
      color: #2d3748;
      font-weight: 600;
      text-transform: uppercase;
      font-size: 0.8rem;
      letter-spacing: 0.5px;
    }
    
    .data-table tbody tr:hover {
      background: #f7fafc;
    }
    
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin: 2rem 0;
    }
    
    .metric-card {
      background: #f7fafc;
      padding: 1.5rem;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      text-align: center;
    }
    
    .metric-value {
      font-size: 2.5rem;
      font-weight: bold;
      color: #3182ce;
      display: block;
      margin-bottom: 0.5rem;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    .metric-label {
      color: #718096;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    .metric-change {
      font-size: 0.875rem;
      margin-top: 0.5rem;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    .metric-change.positive { color: #38a169; }
    .metric-change.negative { color: #e53e3e; }
    
    .recommendations {
      background: #e6fffa;
      padding: 2rem;
      border-radius: 8px;
      border-left: 5px solid #38b2ac;
      margin: 2rem 0;
    }
    
    .recommendations ul {
      margin-left: 1.5rem;
      margin-top: 1rem;
    }
    
    .recommendations li {
      margin-bottom: 0.75rem;
    }
    
    .footer {
      margin-top: 3rem;
      padding-top: 2rem;
      border-top: 2px solid #e2e8f0;
      font-size: 0.875rem;
      color: #718096;
      text-align: center;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    /* Responsive Design */
    @media print {
      body {
        padding: 0;
        background: white;
      }
      
      .report {
        box-shadow: none;
        padding: 1.5rem;
      }
    }
    
    @media (max-width: 768px) {
      body {
        padding: 1rem;
      }
      
      .report {
        padding: 2rem 1.5rem;
      }
      
      h1 {
        font-size: 1.875rem;
      }
      
      h2 {
        font-size: 1.5rem;
      }
      
      h3 {
        font-size: 1.25rem;
      }
      
      .meta {
        flex-direction: column;
        gap: 0.5rem;
      }
      
      .data-table {
        font-size: 0.85rem;
      }
      
      .data-table th,
      .data-table td {
        padding: 0.75rem 0.5rem;
      }
      
      .metrics-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
      }
      
      .metric-value {
        font-size: 2rem;
      }
    }
    
    @media (max-width: 480px) {
      .report {
        padding: 1.5rem 1rem;
      }
      
      h1 {
        font-size: 1.5rem;
      }
      
      h2 {
        font-size: 1.25rem;
      }
      
      .metrics-grid {
        grid-template-columns: 1fr;
      }
      
      .data-table {
        font-size: 0.75rem;
      }
      
      .executive-summary,
      .highlight,
      .recommendations {
        padding: 1.25rem;
      }
    }
  </style>
</head>
<body>
  <div class="report">
    <div class="report-header">
      <div class="report-logo">📄</div>
      <h1>${prompt || 'Comprehensive Business Analysis Report'}</h1>
      <div class="meta">
        <div class="meta-item">
          <strong>Date:</strong>
          <span>${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <div class="meta-item">
          <strong>Report ID:</strong>
          <span>RPT-${Math.floor(Math.random() * 10000)}</span>
        </div>
        <div class="meta-item">
          <strong>Status:</strong>
          <span>AI-Generated</span>
        </div>
      </div>
    </div>
    
    <div class="executive-summary">
      <h2>Executive Summary</h2>
      <p>
        This comprehensive report was automatically generated using advanced AI technology based on your specific prompt requirements. The analysis incorporates industry best practices and data-driven insights to provide actionable recommendations.
      </p>
      <p>
        Our findings indicate strong performance across key metrics with significant opportunities for optimization and growth in targeted areas. The responsive design ensures readability across all devices.
      </p>
    </div>
    
    <div class="metrics-grid">
      <div class="metric-card">
        <span class="metric-value">$2.4M</span>
        <span class="metric-label">Total Revenue</span>
        <div class="metric-change positive">↑ 18.5% YoY</div>
      </div>
      <div class="metric-card">
        <span class="metric-value">89.2%</span>
        <span class="metric-label">Success Rate</span>
        <div class="metric-change positive">↑ 5.3%</div>
      </div>
      <div class="metric-card">
        <span class="metric-value">12,847</span>
        <span class="metric-label">Active Users</span>
        <div class="metric-change positive">↑ 23.7%</div>
      </div>
      <div class="metric-card">
        <span class="metric-value">4.7</span>
        <span class="metric-label">Satisfaction Score</span>
        <div class="metric-change positive">↑ 0.4</div>
      </div>
    </div>
    
    <h2>Detailed Analysis</h2>
    
    <h3>Performance Overview</h3>
    <p>
      The analysis period demonstrates consistent growth across all major performance indicators. Revenue streams have diversified successfully, with a 18.5% year-over-year increase driven primarily by organic growth and strategic market expansion initiatives.
    </p>
    
    <table class="data-table">
      <thead>
        <tr>
          <th>Quarter</th>
          <th>Revenue</th>
          <th>Growth Rate</th>
          <th>Market Share</th>
          <th>Customer Satisfaction</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Q1 2024</td>
          <td>$542,000</td>
          <td>+12.3%</td>
          <td>8.2%</td>
          <td>4.5/5.0</td>
        </tr>
        <tr>
          <td>Q2 2024</td>
          <td>$598,000</td>
          <td>+15.7%</td>
          <td>8.9%</td>
          <td>4.6/5.0</td>
        </tr>
        <tr>
          <td>Q3 2024</td>
          <td>$624,000</td>
          <td>+18.2%</td>
          <td>9.4%</td>
          <td>4.7/5.0</td>
        </tr>
        <tr>
          <td>Q4 2024</td>
          <td>$636,000</td>
          <td>+21.1%</td>
          <td>10.1%</td>
          <td>4.8/5.0</td>
        </tr>
      </tbody>
    </table>
    
    <div class="highlight">
      <strong>⚠️ Key Insight</strong>
      The data reveals a consistent upward trajectory in customer acquisition and retention metrics, suggesting effective market positioning and product-market fit. However, operational efficiency improvements are recommended to maintain sustainable growth rates.
    </div>
    
    <h3>Market Trends</h3>
    <p>
      Current market analysis indicates favorable conditions for continued expansion. Competitive landscape assessment shows opportunities in emerging segments with projected growth rates of 25-30% over the next fiscal year.
    </p>
    
    <h2>Findings & Observations</h2>
    <p>
      Based on comprehensive data analysis and market research, several critical findings have emerged:
    </p>
    <p>
      <strong>Positive Indicators:</strong> Customer retention rates have improved significantly, demonstrating strong brand loyalty and product satisfaction. The expansion into adjacent markets has exceeded initial projections, contributing 23% of new revenue streams.
    </p>
    <p>
      <strong>Areas for Improvement:</strong> Operational costs have increased at a rate slightly above projected targets, suggesting potential optimization opportunities in supply chain and resource allocation processes.
    </p>
    
    <div class="recommendations">
      <h3 style="margin-top: 0;">Strategic Recommendations</h3>
      <ul>
        <li><strong>Scale Core Operations:</strong> Invest in automation and process optimization to reduce operational overhead by 15-20% while maintaining service quality.</li>
        <li><strong>Market Expansion:</strong> Accelerate entry into high-growth segments identified in market analysis with projected ROI of 180% over 24 months.</li>
        <li><strong>Technology Investment:</strong> Allocate resources to AI and machine learning capabilities to enhance product differentiation and operational efficiency.</li>
        <li><strong>Customer Experience:</strong> Implement enhanced feedback loops and personalization features to maintain high satisfaction scores above 4.7.</li>
        <li><strong>Risk Mitigation:</strong> Develop contingency plans for identified market volatility scenarios with particular focus on supply chain resilience.</li>
      </ul>
    </div>
    
    <h2>Conclusion</h2>
    <p>
      The analysis demonstrates strong overall performance with clear pathways for sustainable growth. Implementation of recommended strategies, coupled with continued focus on operational excellence, positions the organization favorably for achieving ambitious targets in the upcoming fiscal period.
    </p>
    <p>
      This AI-generated report provides a foundation for informed decision-making. Stakeholders are encouraged to review detailed appendices and supplementary data for comprehensive understanding of underlying assumptions and methodologies.
    </p>
    
    <div class="footer">
      <p>This report was automatically generated by AI Canvas Studio</p>
      <p>Confidential • For Internal Use Only • Generated on ${new Date().toLocaleDateString()}</p>
    </div>
  </div>
  
  <script>
    // Print functionality
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        window.print();
      }
    });
  </script>
</body>
</html>`,
    validations
  };
}