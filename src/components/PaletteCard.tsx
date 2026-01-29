import { useState, useRef, useEffect } from 'react';
import { Palette } from '@/lib/api';
import { cn } from '@/lib/utils';
import { Copy, Sparkles } from 'lucide-react';

interface PaletteCardProps {
  palette: Palette;
  onGenerate: (color: string) => void;
}

interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  color: string;
}

export function PaletteCard({ palette, onGenerate }: PaletteCardProps) {
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    visible: false,
    x: 0,
    y: 0,
    color: '',
  });
  const menuRef = useRef<HTMLDivElement>(null);

  const copyToClipboard = (color: string) => {
    navigator.clipboard.writeText(color);
    setContextMenu({ ...contextMenu, visible: false });
  };

  const handleContextMenu = (e: React.MouseEvent, color: string) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      color,
    });
  };

  const handleGenerate = () => {
    onGenerate(contextMenu.color);
    setContextMenu({ ...contextMenu, visible: false });
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setContextMenu({ ...contextMenu, visible: false });
      }
    };

    if (contextMenu.visible) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [contextMenu]);

  return (
    <>
      <div className="group rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md">
        <h3 className="mb-4 text-lg font-semibold text-card-foreground">{palette.text}</h3>

        {/* Color swatches */}
        <div className="mb-4 flex gap-2 overflow-hidden rounded-md">
          {palette.colors.map((color, index) => (
            <button
              key={index}
              onClick={() => copyToClipboard(color)}
              onContextMenu={(e) => handleContextMenu(e, color)}
              className="group/swatch relative flex-1 cursor-pointer transition-all hover:scale-105"
              style={{ backgroundColor: color }}
              title={`${color} - Left click to copy, right click for options`}
            >
              <div className="aspect-square w-full" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 font-mono text-xs font-medium text-white opacity-0 transition-all group-hover/swatch:bg-black/50 group-hover/swatch:opacity-100">
                {color}
              </div>
            </button>
          ))}
        </div>

        {/* Tags */}
        {palette.tags && palette.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {palette.tags.slice(0, 5).map((tag, index) => (
              <span
                key={index}
                className={cn(
                  "rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                )}
              >
                {tag}
              </span>
            ))}
            {palette.tags.length > 5 && (
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                +{palette.tags.length - 5} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Context Menu */}
      {contextMenu.visible && (
        <div
          ref={menuRef}
          className="fixed z-50 min-w-[160px] rounded-lg border border-border bg-card shadow-lg"
          style={{
            left: `${contextMenu.x}px`,
            top: `${contextMenu.y}px`,
          }}
        >
          <div className="p-1">
            <button
              onClick={() => copyToClipboard(contextMenu.color)}
              className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Copy className="h-4 w-4" />
              <span>Copy</span>
            </button>
            <button
              onClick={handleGenerate}
              className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Sparkles className="h-4 w-4" />
              <span>Generate</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
