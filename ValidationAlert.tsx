import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { ValidationIssue } from '../App';
import { Button } from './ui/button';

interface ValidationAlertProps {
  issues: ValidationIssue[];
  onDismiss: () => void;
}

export function ValidationAlert({ issues, onDismiss }: ValidationAlertProps) {
  if (issues.length === 0) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertTriangle className="w-4 h-4 text-red-400" />;
      case 'warning': return <Info className="w-4 h-4 text-yellow-400" />;
      case 'fix': return <CheckCircle2 className="w-4 h-4 text-green-400" />;
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'error': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'warning': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'fix': return 'bg-green-500/10 text-green-400 border-green-500/20';
    }
  };

  return (
    <Alert className="bg-zinc-900 border-zinc-800 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4 flex-1 overflow-x-auto">
        <div className="flex items-center gap-2 shrink-0">
          <AlertTriangle className="w-4 h-4 text-blue-400" />
          <AlertDescription className="text-sm text-zinc-300">
            AI Validation Results
          </AlertDescription>
        </div>
        
        <div className="flex items-center gap-3">
          {issues.map((issue, idx) => (
            <div key={idx} className="flex items-center gap-1.5 shrink-0">
              {getIcon(issue.type)}
              <span className="text-xs text-zinc-400">{issue.message}</span>
              <Badge variant="outline" className={`text-xs ${getBadgeColor(issue.type)}`}>
                {issue.type}
              </Badge>
            </div>
          ))}
        </div>
      </div>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={onDismiss}
        className="h-6 w-6 p-0 shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </Button>
    </Alert>
  );
}