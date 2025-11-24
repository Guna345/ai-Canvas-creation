import { Button } from './ui/button';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { Globe, BarChart3, FileText, Sparkles, Play, ClipboardList } from 'lucide-react';
import { ArtifactType } from '../App';

interface ArtifactToolbarProps {
  artifactType: ArtifactType;
  onArtifactTypeChange: (type: ArtifactType) => void;
  onGenerate: () => void;
  onRun: () => void;
  isGenerating: boolean;
  onGenerateTestCase?: () => void;
  hasArtifact?: boolean;
}

export function ArtifactToolbar({
  artifactType,
  onArtifactTypeChange,
  onGenerate,
  onRun,
  isGenerating,
  onGenerateTestCase,
  hasArtifact
}: ArtifactToolbarProps) {
  return (
    <div className="flex items-center gap-3">
      {/* Artifact Type Selector */}
      <Tabs value={artifactType} onValueChange={(v) => onArtifactTypeChange(v as ArtifactType)}>
        <TabsList className="bg-zinc-800 border border-zinc-700">
          <TabsTrigger value="web" className="data-[state=active]:bg-zinc-700 text-white">
            <Globe className="w-3.5 h-3.5 mr-1.5" />
            Website
          </TabsTrigger>
          <TabsTrigger value="chart" className="data-[state=active]:bg-zinc-700 text-white">
            <BarChart3 className="w-3.5 h-3.5 mr-1.5" />
            Chart
          </TabsTrigger>
          <TabsTrigger value="documentation" className="data-[state=active]:bg-zinc-700 text-white">
            <FileText className="w-3.5 h-3.5 mr-1.5" />
            Documentation
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onRun}
          className="border-zinc-700 hover:bg-zinc-800 text-black"
        >
          <Play className="w-3.5 h-3.5 mr-1.5" />
          Preview
        </Button>
        {onGenerateTestCase && (
          <Button
            variant="outline"
            size="sm"
            onClick={onGenerateTestCase}
            className="border-zinc-700 hover:bg-zinc-800 text-black"
          >
            <ClipboardList className="w-3.5 h-3.5 mr-1.5" />
            Test Case
          </Button>
        )}
      </div>
    </div>
  );
}