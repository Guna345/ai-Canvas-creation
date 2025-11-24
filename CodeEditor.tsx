import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Code2, FileCode, Copy, Check, ChevronDown } from 'lucide-react';
import { ArtifactType } from '../App';
import { useState } from 'react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface CodeEditorProps {
  code: string;
  onCodeChange: (code: string) => void;
  artifactType: ArtifactType;
  currentPrompt: string;
}

export function CodeEditor({ code, onCodeChange, artifactType, currentPrompt }: CodeEditorProps) {
  const [copied, setCopied] = useState(false);
  const [isConverting, setIsConverting] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConvertLanguage = (targetLanguage: string) => {
    setIsConverting(true);
    // Simulate conversion - in a real app, this would call an AI API
    setTimeout(() => {
      const convertedCode = `<!-- Code converted to ${targetLanguage} -->\n<!-- This is a simulated conversion. In production, this would use AI to translate the code. -->\n\n${code}`;
      onCodeChange(convertedCode);
      setIsConverting(false);
    }, 1000);
  };

  const LANGUAGES = [
    { name: 'Python', value: 'python' },
    { name: 'JavaScript', value: 'javascript' },
    { name: 'TypeScript', value: 'typescript' },
    { name: 'Java', value: 'java' },
    { name: 'C++', value: 'cpp' },
    { name: 'C#', value: 'csharp' },
    { name: 'Go', value: 'go' },
    { name: 'Rust', value: 'rust' },
    { name: 'PHP', value: 'php' },
    { name: 'Ruby', value: 'ruby' },
  ];

  const getLanguageBadge = () => {
    if (artifactType === 'web') return 'HTML/CSS/JS';
    if (artifactType === 'chart') return 'HTML/Chart.js';
    return 'HTML/Test Docs';
  };

  const lineCount = code.split('\n').length;

  return (
    <div className="flex flex-col h-full bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-zinc-800 bg-zinc-800/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm">Code Editor</span>
            </div>
            <Badge variant="secondary" className="text-xs bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
              {getLanguageBadge()}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs text-zinc-500">{lineCount} lines</div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              disabled={!code}
              className="h-7 text-xs"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 mr-1" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 mr-1" />
                  Copy
                </>
              )}
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                disabled={!code}
                className="inline-flex items-center justify-center gap-1.5 h-7 px-3 rounded-md text-xs hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 disabled:pointer-events-none disabled:opacity-50"
              >
                <ChevronDown className="w-3 h-3" />
                Convert
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                {LANGUAGES.map((language) => (
                  <DropdownMenuItem
                    key={language.value}
                    onClick={() => handleConvertLanguage(language.value)}
                    disabled={isConverting}
                  >
                    {language.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Code Editor */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {code ? (
          <div className="flex-1 overflow-auto">
            <Textarea
              value={code}
              onChange={(e) => onCodeChange(e.target.value)}
              className="w-full h-full bg-zinc-950 border-0 text-zinc-100 font-mono text-xs resize-none focus:ring-0 focus:outline-none leading-relaxed p-4"
              spellCheck={false}
            />
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center space-y-3 px-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-zinc-800 flex items-center justify-center">
                <FileCode className="w-8 h-8 text-zinc-600" />
              </div>
              <div className="space-y-1">
                <div className="text-sm text-zinc-400">No code generated yet</div>
                <div className="text-xs text-zinc-600">Enter a prompt and click Generate to start</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer - Documentation Hook */}
      {currentPrompt && code && (
        <div className="p-3 border-t border-zinc-800 bg-zinc-950/50">
          <div className="flex items-start gap-2">
            <div className="w-1 h-full bg-emerald-500 rounded-full mt-1" />
            <div className="flex-1 space-y-1">
              <div className="text-xs text-emerald-400">Generated from prompt:</div>
              <div className="text-xs text-zinc-500 italic truncate">"{currentPrompt}"</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}