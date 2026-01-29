import { useState } from 'react';
import { Palette } from 'lucide-react';

interface ColorPickerProps {
  onColorChange: (color: string) => void;
  defaultColor?: string;
}

export function ColorPicker({ onColorChange, defaultColor = '#3b82f6' }: ColorPickerProps) {
  const [color, setColor] = useState(defaultColor);

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setColor(newColor);
    onColorChange(newColor);
  };

  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <input
          type="color"
          value={color}
          onChange={handleColorChange}
          className="h-16 w-16 cursor-pointer rounded-lg border-2 border-border"
          title="Select a color"
        />
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Palette className="h-4 w-4" />
          <span>Select a color</span>
        </div>
        <div className="font-mono text-lg font-semibold uppercase">{color}</div>
      </div>
    </div>
  );
}
