import { Palette } from '@/lib/api';
import { cn } from '@/lib/utils';

interface PaletteCardProps {
  palette: Palette;
}

export function PaletteCard({ palette }: PaletteCardProps) {
  const copyToClipboard = (color: string) => {
    navigator.clipboard.writeText(color);
  };

  return (
    <div className="group rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md">
      <h3 className="mb-4 text-lg font-semibold text-card-foreground">{palette.text}</h3>

      {/* Color swatches */}
      <div className="mb-4 flex gap-2 overflow-hidden rounded-md">
        {palette.colors.map((color, index) => (
          <button
            key={index}
            onClick={() => copyToClipboard(color)}
            className="group/swatch relative flex-1 cursor-pointer transition-all hover:scale-105"
            style={{ backgroundColor: color }}
            title={`${color} - Click to copy`}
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
  );
}
