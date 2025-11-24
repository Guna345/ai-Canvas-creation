import { useState } from 'react';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Sparkles, History, Lightbulb, Upload, FileText, X } from 'lucide-react';
import { ArtifactType } from '../App';

interface PromptPanelProps {
  prompt: string;
  onPromptChange: (prompt: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  promptHistory: string[];
  artifactType: ArtifactType;
}

const PROMPT_EXAMPLES = {
  web: [
    'Create a contact form with name, email, and message fields',
    'Build a pricing page with three card tiers',
    'Design a hero section with a gradient background'
  ],
  chart: [
    'Show monthly sales data in a bar chart',
    'Create a pie chart for market share distribution',
    'Display line chart for user growth over time'
  ],
  documentation: [
    'Generate test cases for a login feature',
    'Create API endpoint documentation with examples',
    'Build test case documentation for form validation'
  ]
};

export function PromptPanel({
  prompt,
  onPromptChange,
  onGenerate,
  isGenerating,
  promptHistory,
  artifactType
}: PromptPanelProps) {
  const [showHistory, setShowHistory] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onGenerate();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        onPromptChange(`Generate documentation based on this file content:\n\n${content}`);
      };
      reader.readAsText(file);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    onPromptChange('');
  };

  return (
    <div className="flex flex-col h-full bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-zinc-800 bg-zinc-800/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm">Prompt Input</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowHistory(!showHistory)}
            className="h-7 text-xs"
          >
            <History className="w-3 h-3 mr-1" />
            History
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-4 gap-4 overflow-auto">
        {/* Prompt Examples */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Lightbulb className="w-3 h-3" />
            <span>Quick Examples:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROMPT_EXAMPLES[artifactType].map((example, idx) => (
              <Badge
                key={idx}
                variant="outline"
                className="cursor-pointer hover:bg-zinc-800 text-xs border-zinc-700 text-zinc-300"
                onClick={() => onPromptChange(example)}
              >
                {example}
              </Badge>
            ))}
          </div>
        </div>

        {/* Main Prompt Input */}
        <div className="flex-1 flex flex-col gap-2">
          <label className="text-xs text-zinc-400">
            Describe what you want to create:
          </label>
          <Textarea
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={artifactType === 'documentation' ? "e.g., Generate test cases for login functionality, user registration flow, or API endpoints..." : "e.g., Create a modern landing page with a hero section, features grid, and call-to-action button..."}
            className="flex-1 bg-zinc-950 border-zinc-700 text-zinc-100 resize-none focus:border-violet-500 focus:ring-violet-500/20 min-h-[150px]"
          />
          <div className="text-xs text-zinc-500">
            Press <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded border border-zinc-700">⌘</kbd> + 
            <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded border border-zinc-700 ml-1">Enter</kbd> to generate
          </div>
        </div>

        {/* Prompt History */}
        {showHistory && promptHistory.length > 0 && (
          <div className="border-t border-zinc-800 pt-4 space-y-2">
            <div className="text-xs text-zinc-400">Recent Prompts:</div>
            <div className="space-y-2 max-h-32 overflow-auto">
              {promptHistory.slice(0, 5).map((p, idx) => (
                <div
                  key={idx}
                  className="text-xs p-2 bg-zinc-950 rounded border border-zinc-800 cursor-pointer hover:border-zinc-700 truncate"
                  onClick={() => onPromptChange(p)}
                  title={p}
                >
                  {p}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Documentation Hook */}
        {artifactType === 'documentation' ? (
          <div className="border border-zinc-800 rounded-lg p-3 bg-zinc-950/50">
            <div className="flex items-start gap-2">
              <Upload className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
              <div className="flex-1 space-y-2">
                <div className="text-xs text-violet-400">Upload File (Optional)</div>
                <div className="text-xs text-zinc-400 leading-relaxed">
                  Upload a file to generate documentation based on its content
                </div>
                
                {uploadedFile ? (
                  <div className="flex items-center gap-2 p-2 bg-zinc-900 rounded border border-zinc-700">
                    <FileText className="w-4 h-4 text-green-400" />
                    <span className="text-xs text-zinc-300 flex-1 truncate">{uploadedFile.name}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleRemoveFile}
                      className="h-6 w-6 p-0 hover:bg-zinc-800"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ) : (
                  <label className="block">
                    <input
                      type="file"
                      accept=".txt,.md,.json,.js,.ts,.tsx,.jsx,.py,.java,.cpp,.c,.html,.css"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <div className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-zinc-700 rounded cursor-pointer hover:border-violet-500 hover:bg-zinc-900/50 transition-colors">
                      <Upload className="w-4 h-4 text-zinc-400" />
                      <span className="text-xs text-zinc-400">Click to upload file</span>
                    </div>
                  </label>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="border border-zinc-800 rounded-lg p-3 bg-zinc-950/50">
            <div className="flex items-start gap-2">
              <div className="w-1 h-full bg-violet-500 rounded-full" />
              <div className="flex-1 space-y-1">
                <div className="text-xs text-violet-400">Design Rationale</div>
                <div className="text-xs text-zinc-400 leading-relaxed">
                  Prompts are processed by AI to generate artifacts. Clear, specific prompts yield better results.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-zinc-800 bg-zinc-800/50">
        <Button
          onClick={onGenerate}
          disabled={isGenerating || !prompt.trim()}
          className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Artifact
            </>
          )}
        </Button>
      </div>
    </div>
  );
}