import { useEffect, useRef, useState } from 'react';
import { Badge } from './ui/badge';
import { Monitor, Smartphone, Tablet, Play, RefreshCw, Palette, MousePointer2 } from 'lucide-react';
import { ArtifactType } from '../App';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';

interface LivePreviewProps {
  code: string;
  artifactType: ArtifactType;
}

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

interface ColorPalette {
  name: string;
  category: string;
  value: string;
}

export function LivePreview({ code, artifactType }: LivePreviewProps) {
  const [viewportSize, setViewportSize] = useState<ViewportSize>('desktop');
  const [isLive, setIsLive] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [iframeKey, setIframeKey] = useState(0);
  const [colorPaletteOpen, setColorPaletteOpen] = useState(false);
  const [colorPalette, setColorPalette] = useState<ColorPalette[]>([]);
  const [modifiedCode, setModifiedCode] = useState(code);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedElement, setSelectedElement] = useState<{
    xpath: string;
    currentColor: string;
  } | null>(null);
  const [editColor, setEditColor] = useState('#000000');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (code && isLive) {
      setLastUpdate(new Date());
    }
  }, [code, isLive]);

  // Setup edit mode iframe interaction
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'elementSelected') {
        setSelectedElement({
          xpath: event.data.xpath,
          currentColor: event.data.currentColor
        });
        setEditColor(event.data.currentColor);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
    setSelectedElement(null);
    if (!isEditMode) {
      // Refresh iframe with edit mode script injected
      setIframeKey(prev => prev + 1);
    }
  };

  const applyColorChange = () => {
    if (!selectedElement) return;

    // Send message to iframe to apply color change
    if (iframeRef.current?.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage({
          type: 'applyColorChange',
          xpath: selectedElement.xpath,
          newColor: editColor
        }, '*');
      } catch (e) {
        console.warn('Could not send message to iframe:', e);
      }
    }
    
    setSelectedElement(null);
  };

  // Get the code with edit mode script injected
  const getDisplayCode = () => {
    if (!isEditMode || !code) return code;

    // Inject edit mode script into the HTML
    const editModeScript = `
    <script>
      (function() {
        let selectedElement = null;
        
        function getXPath(element) {
          if (element.id !== '') {
            return 'id("' + element.id + '")';
          }
          if (element === document.body) {
            return '/html/body';
          }
          let ix = 0;
          const siblings = element.parentNode ? element.parentNode.childNodes : [];
          for (let i = 0; i < siblings.length; i++) {
            const sibling = siblings[i];
            if (sibling === element) {
              const parentPath = getXPath(element.parentNode);
              return parentPath + '/' + element.tagName.toLowerCase() + '[' + (ix + 1) + ']';
            }
            if (sibling.nodeType === 1 && sibling.tagName === element.tagName) {
              ix++;
            }
          }
          return '';
        }
        
        function rgbToHex(rgb) {
          if (rgb.startsWith('#')) return rgb;
          const result = rgb.match(/\\d+/g);
          if (!result) return '#000000';
          return '#' + result.map(x => {
            const hex = parseInt(x).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
          }).join('');
        }
        
        // Listen for color change messages
        window.addEventListener('message', function(e) {
          if (e.data.type === 'applyColorChange') {
            try {
              const result = document.evaluate(
                e.data.xpath,
                document,
                null,
                XPathResult.FIRST_ORDERED_NODE_TYPE,
                null
              );
              const element = result.singleNodeValue;
              if (element) {
                element.style.color = e.data.newColor;
                element.style.outline = '';
              }
            } catch (err) {
              console.error('XPath evaluation failed:', err);
            }
          }
        });
        
        document.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          
          if (selectedElement) {
            selectedElement.style.outline = '';
          }
          
          selectedElement = e.target;
          selectedElement.style.outline = '2px dashed #8b5cf6';
          
          const computedStyle = window.getComputedStyle(selectedElement);
          const currentColor = rgbToHex(computedStyle.color);
          const xpath = getXPath(selectedElement);
          
          window.parent.postMessage({
            type: 'elementSelected',
            xpath: xpath,
            currentColor: currentColor
          }, '*');
        }, true);
      })();
    </script>
    `;

    // Insert script before closing body tag
    if (code.includes('</body>')) {
      return code.replace('</body>', editModeScript + '</body>');
    } else if (code.includes('</html>')) {
      return code.replace('</html>', editModeScript + '</html>');
    } else {
      return code + editModeScript;
    }
  };

  const handleRefresh = () => {
    setIframeKey(prev => prev + 1);
    setLastUpdate(new Date());
  };

  const extractColors = () => {
    const colors: ColorPalette[] = [];
    const colorRegex = /#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b|rgb\([^)]+\)|rgba\([^)]+\)/g;
    const matches = code.match(colorRegex) || [];
    
    const uniqueColors = Array.from(new Set(matches));
    
    // Sample color palette with categories
    const defaultPalette: ColorPalette[] = [
      { name: 'Primary', category: 'Brand', value: '#3b82f6' },
      { name: 'Secondary', category: 'Brand', value: '#8b5cf6' },
      { name: 'Accent', category: 'Brand', value: '#ec4899' },
      { name: 'Success', category: 'Status', value: '#10b981' },
      { name: 'Warning', category: 'Status', value: '#f59e0b' },
      { name: 'Error', category: 'Status', value: '#ef4444' },
      { name: 'Background', category: 'Surface', value: '#ffffff' },
      { name: 'Surface', category: 'Surface', value: '#f3f4f6' },
      { name: 'Text Primary', category: 'Text', value: '#111827' },
      { name: 'Text Secondary', category: 'Text', value: '#6b7280' },
    ];
    
    if (uniqueColors.length > 0) {
      uniqueColors.slice(0, 12).forEach((color, index) => {
        colors.push({
          name: `Color ${index + 1}`,
          category: 'Extracted',
          value: color
        });
      });
    } else {
      return defaultPalette;
    }
    
    return colors.length > 0 ? colors : defaultPalette;
  };

  const handleOpenColorPalette = () => {
    const extracted = extractColors();
    setColorPalette(extracted);
    setColorPaletteOpen(true);
  };

  const handleColorChange = (index: number, newColor: string) => {
    const updatedPalette = [...colorPalette];
    const oldColor = updatedPalette[index].value;
    updatedPalette[index].value = newColor;
    setColorPalette(updatedPalette);
    
    // Replace color in code
    const newCode = code.replace(new RegExp(oldColor, 'g'), newColor);
    setModifiedCode(newCode);
    setIframeKey(prev => prev + 1);
  };

  const getViewportWidth = () => {
    switch (viewportSize) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      default: return '100%';
    }
  };

  const getArtifactIcon = () => {
    switch (artifactType) {
      case 'web': return <Monitor className="w-4 h-4" />;
      case 'chart': return '📊';
      case 'documentation': return '📋';
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-zinc-800 bg-zinc-800/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Play className="w-4 h-4 text-blue-400" />
              <span className="text-sm">Live Preview</span>
            </div>
            <Badge variant="secondary" className={`text-xs ${isLive ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-zinc-700 text-zinc-400'}`}>
              {isLive ? '● Live' : '○ Paused'}
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Viewport Size Selector */}
            <div className="flex items-center gap-1 bg-zinc-950 rounded-lg p-1">
              <button
                onClick={() => setViewportSize('desktop')}
                className={`p-1.5 rounded transition-colors ${
                  viewportSize === 'desktop' ? 'bg-zinc-700 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
                }`}
                title="Desktop view"
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewportSize('tablet')}
                className={`p-1.5 rounded transition-colors ${
                  viewportSize === 'tablet' ? 'bg-zinc-700 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
                }`}
                title="Tablet view"
              >
                <Tablet className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewportSize('mobile')}
                className={`p-1.5 rounded transition-colors ${
                  viewportSize === 'mobile' ? 'bg-zinc-700 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
                }`}
                title="Mobile view"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefresh}
              className="h-7 text-xs"
            >
              <RefreshCw className="w-3 h-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleEditMode}
              disabled={!code}
              className={`h-7 text-xs ${isEditMode ? 'bg-violet-500/20 text-violet-300 hover:bg-violet-500/30' : ''}`}
              title="Edit Mode - Click elements to change text color"
            >
              <MousePointer2 className="w-3 h-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleOpenColorPalette}
              disabled={!code}
              className="h-7 text-xs"
              title="Color Palette"
            >
              <Palette className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </div>

      {/* Color Palette Modal */}
      <Dialog open={colorPaletteOpen} onOpenChange={setColorPaletteOpen}>
        <DialogContent className="max-w-2xl bg-zinc-900 border-zinc-800">
          <DialogHeader>
            <DialogTitle className="text-zinc-100">Color Palette</DialogTitle>
            <DialogDescription className="text-zinc-400">
              View and customize the color system used in your generated artifact
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 max-h-[60vh] overflow-y-auto">
            {/* Group colors by category */}
            {Object.entries(
              colorPalette.reduce((acc, color) => {
                if (!acc[color.category]) acc[color.category] = [];
                acc[color.category].push(color);
                return acc;
              }, {} as Record<string, ColorPalette[]>)
            ).map(([category, colors]) => (
              <div key={category} className="space-y-3">
                <h3 className="text-sm text-zinc-300">{category}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {colors.map((color, index) => {
                    const globalIndex = colorPalette.findIndex(c => c === color);
                    return (
                      <div
                        key={globalIndex}
                        className="group relative bg-zinc-800/50 rounded-lg p-3 border border-zinc-700 hover:border-zinc-600 transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div
                              className="w-12 h-12 rounded-lg border border-zinc-700 shadow-sm"
                              style={{ backgroundColor: color.value }}
                            />
                            <input
                              type="color"
                              value={color.value}
                              onChange={(e) => handleColorChange(globalIndex, e.target.value)}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                              title="Click to change color"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs text-zinc-300 truncate">
                              {color.name}
                            </div>
                            <div className="text-xs text-zinc-500 font-mono mt-1">
                              {color.value}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
            <div className="text-xs text-zinc-500">
              Click on any color swatch to customize
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setColorPaletteOpen(false)}
              className="border-zinc-700 text-zinc-300"
            >
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Preview Area */}
      <div className="flex-1 overflow-auto bg-zinc-950 p-4 relative">
        {code ? (
          <>
            <div 
              className="mx-auto transition-all duration-300 h-full"
              style={{ 
                width: getViewportWidth(),
                maxWidth: '100%'
              }}
            >
              <iframe
                key={iframeKey}
                className="w-full h-full bg-white rounded-lg shadow-2xl"
                title="Live Preview"
                sandbox="allow-scripts allow-forms allow-modals"
                srcDoc={getDisplayCode()}
                ref={iframeRef}
              />
            </div>
            
            {/* Floating Color Picker for Edit Mode */}
            {isEditMode && selectedElement && (
              <div className="absolute top-4 right-4 bg-zinc-800 border border-zinc-700 rounded-lg shadow-2xl p-4 z-10 w-72 animate-in fade-in slide-in-from-right-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm text-zinc-200">Edit Text Color</h3>
                    <button
                      onClick={() => setSelectedElement(null)}
                      className="text-zinc-500 hover:text-zinc-300 text-xs"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-xs text-zinc-400">Current Color</div>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-10 h-10 rounded border border-zinc-600"
                        style={{ backgroundColor: selectedElement.currentColor }}
                      />
                      <div className="text-xs font-mono text-zinc-400">{selectedElement.currentColor}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-xs text-zinc-400">New Color</div>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={editColor}
                        onChange={(e) => setEditColor(e.target.value)}
                        className="w-10 h-10 rounded border border-zinc-600 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={editColor}
                        onChange={(e) => setEditColor(e.target.value)}
                        className="flex-1 bg-zinc-900 border border-zinc-700 rounded px-2 py-1.5 text-xs font-mono text-zinc-300 focus:outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      onClick={applyColorChange}
                      className="flex-1 bg-violet-600 hover:bg-violet-700 text-white"
                    >
                      Apply
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedElement(null)}
                      className="flex-1 border-zinc-700 text-zinc-300"
                    >
                      Cancel
                    </Button>
                  </div>
                  
                  <div className="pt-2 border-t border-zinc-700">
                    <div className="text-xs text-zinc-500">
                      💡 Tip: Click any text element in the preview to select it
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Edit Mode Indicator */}
            {isEditMode && !selectedElement && (
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-violet-600 text-white px-4 py-2 rounded-full text-xs shadow-lg animate-pulse">
                🎨 Edit Mode Active - Click any text to change its color
              </div>
            )}
          </>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-3">
              <div className="text-5xl opacity-50">{getArtifactIcon()}</div>
              <div className="space-y-1">
                <div className="text-sm text-zinc-400">Preview will appear here</div>
                <div className="text-xs text-zinc-600">Generate an artifact to see it live</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      {lastUpdate && (
        <div className="px-4 py-2 border-t border-zinc-800 bg-zinc-950/50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Last updated: {lastUpdate.toLocaleTimeString()}
          </div>
          <button
            onClick={() => setIsLive(!isLive)}
            className="text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            {isLive ? 'Pause auto-update' : 'Resume auto-update'}
          </button>
        </div>
      )}
    </div>
  );
}