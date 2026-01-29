import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ColorPicker } from '@/components/ColorPicker';
import { PaletteCard } from '@/components/PaletteCard';
import { searchPalettesByColor } from '@/lib/api';
import { hexToColorName } from '@/lib/colorUtils';
import { Loader2 } from 'lucide-react';

function App() {
  const [selectedColor, setSelectedColor] = useState('#3b82f6');
  const colorName = hexToColorName(selectedColor);

  const { data: palettes, isLoading, error } = useQuery({
    queryKey: ['palettes', colorName],
    queryFn: () => searchPalettesByColor(colorName),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="mb-2 text-4xl font-bold tracking-tight">Color Palette Generator</h1>
            <p className="text-muted-foreground">
              Select a color to discover beautiful palettes
            </p>
          </div>
          <ColorPicker onColorChange={setSelectedColor} defaultColor={selectedColor} />
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold">
            Palettes for <span className="text-primary">{colorName}</span>
          </h2>
        </div>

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

        {/* Empty state */}
        {!isLoading && !error && palettes && palettes.length === 0 && (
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
              <PaletteCard key={palette.id} palette={palette} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
