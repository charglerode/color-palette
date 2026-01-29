import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ColorPicker } from '@/components/ColorPicker';
import { PaletteCard } from '@/components/PaletteCard';
import { searchPalettesByColor } from '@/lib/api';
import { hexToColorName } from '@/lib/colorUtils';
import { Loader2, Sparkles } from 'lucide-react';

function App() {
  const [selectedColor, setSelectedColor] = useState('#3b82f6');
  const [queryColor, setQueryColor] = useState<string | null>(null);

  const colorName = queryColor ? hexToColorName(queryColor) : null;

  const { data: palettes, isLoading, error } = useQuery({
    queryKey: ['palettes', colorName],
    queryFn: () => searchPalettesByColor(colorName!),
    enabled: colorName !== null,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const handleGenerate = () => {
    setQueryColor(selectedColor);
  };

  const handleGenerateFromPalette = (color: string) => {
    setSelectedColor(color);
    setQueryColor(color);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="mb-2 text-4xl font-bold tracking-tight">Color Palette Generator</h1>
            <p className="text-muted-foreground">
              Select a color and click generate to discover beautiful palettes
            </p>
          </div>
          <div className="flex items-center gap-4">
            <ColorPicker value={selectedColor} onColorChange={setSelectedColor} />
            <button
              onClick={handleGenerate}
              className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95"
            >
              <Sparkles className="h-5 w-5" />
              Generate
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        {colorName && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold">
              Palettes for <span className="text-primary">{colorName}</span>
            </h2>
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span>Loading palettes...</span>
            </div>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6 text-center">
              <h3 className="mb-2 font-semibold text-destructive">Error loading palettes</h3>
              <p className="text-sm text-muted-foreground">
                {error instanceof Error ? error.message : 'An unknown error occurred'}
              </p>
            </div>
          </div>
        )}

        {/* Initial state */}
        {!colorName && !isLoading && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
              <Sparkles className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-semibold">Ready to generate palettes</h3>
              <p className="text-muted-foreground">
                Select a color and click the Generate button to get started
              </p>
            </div>
          </div>
        )}

        {/* Empty state */}
        {colorName && !isLoading && !error && palettes && palettes.length === 0 && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
              <h3 className="mb-2 text-lg font-semibold">No palettes found</h3>
              <p className="text-muted-foreground">
                Try selecting a different color to find matching palettes
              </p>
            </div>
          </div>
        )}

        {/* Palettes grid */}
        {!isLoading && !error && palettes && palettes.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {palettes.map((palette) => (
              <PaletteCard
                key={palette.id}
                palette={palette}
                onGenerate={handleGenerateFromPalette}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
