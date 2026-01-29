import { Palette } from 'lucide-react';

interface ColorPickerProps {
  value: string;
  onColorChange: (color: string) => void;
}

export function ColorPicker({ value, onColorChange }: ColorPickerProps) {
  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onColorChange(e.target.value);
  };

  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <input
          type="color"
          value={value}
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
        <div className="font-mono text-lg font-semibold uppercase">{value}</div>
      </div>
    </div>
  );
}
