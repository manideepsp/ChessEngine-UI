import { Card } from './ui/card';
import { Button } from './ui/button';
import { ChessTheme } from '../App';
import { RotateCcw, Check } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

interface ThemeConfigPanelProps {
  theme: ChessTheme;
  onThemeChange: (theme: ChessTheme) => void;
}

const presetThemes = [
  { name: 'Classic', lightSquare: '#EEEED2', darkSquare: '#769656' },
  { name: 'Brown', lightSquare: '#F0D9B5', darkSquare: '#B58863' },
  { name: 'Blue', lightSquare: '#DEE3E6', darkSquare: '#8CA2AD' },
  { name: 'Green', lightSquare: '#FFFFDD', darkSquare: '#86A666' },
  { name: 'Purple', lightSquare: '#E8E4F0', darkSquare: '#9B7EBD' },
  { name: 'Wood', lightSquare: '#E3C16F', darkSquare: '#8B4513' },
];

export function ThemeConfigPanel({ theme, onThemeChange }: ThemeConfigPanelProps) {
  const [lightSquare, setLightSquare] = useState(theme.lightSquare);
  const [darkSquare, setDarkSquare] = useState(theme.darkSquare);

  const handleApply = () => {
    onThemeChange({
      ...theme,
      lightSquare,
      darkSquare,
    });
  };

  const handleReset = () => {
    const defaultTheme = presetThemes[0];
    setLightSquare(defaultTheme.lightSquare);
    setDarkSquare(defaultTheme.darkSquare);
    onThemeChange({
      ...theme,
      lightSquare: defaultTheme.lightSquare,
      darkSquare: defaultTheme.darkSquare,
    });
  };

  const handlePreset = (preset: typeof presetThemes[0]) => {
    setLightSquare(preset.lightSquare);
    setDarkSquare(preset.darkSquare);
    onThemeChange({
      ...theme,
      lightSquare: preset.lightSquare,
      darkSquare: preset.darkSquare,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="p-4">
        <h2 className="mb-4">Board Theme</h2>

        {/* Color Pickers */}
        <div className="space-y-4 mb-4">
          <div>
            <label className="text-sm text-slate-600 mb-2 block">Light Squares</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={lightSquare}
                onChange={(e) => setLightSquare(e.target.value)}
                className="w-12 h-12 rounded border border-slate-300 cursor-pointer"
              />
              <input
                type="text"
                value={lightSquare}
                onChange={(e) => setLightSquare(e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-600 mb-2 block">Dark Squares</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={darkSquare}
                onChange={(e) => setDarkSquare(e.target.value)}
                className="w-12 h-12 rounded border border-slate-300 cursor-pointer"
              />
              <input
                type="text"
                value={darkSquare}
                onChange={(e) => setDarkSquare(e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded text-sm"
              />
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="mb-4">
          <label className="text-sm text-slate-600 mb-2 block">Preview</label>
          <div className="grid grid-cols-4 w-32 h-32 border border-slate-300 rounded overflow-hidden">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className="w-8 h-8"
                style={{
                  backgroundColor: (Math.floor(i / 4) + (i % 4)) % 2 === 0 ? lightSquare : darkSquare,
                }}
              />
            ))}
          </div>
        </div>

        {/* Preset Themes */}
        <div className="mb-4">
          <label className="text-sm text-slate-600 mb-2 block">Preset Themes</label>
          <div className="grid grid-cols-2 gap-2">
            {presetThemes.map((preset) => (
              <button
                key={preset.name}
                onClick={() => handlePreset(preset)}
                className="p-2 border border-slate-300 rounded hover:border-slate-400 transition-colors text-left"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">{preset.name}</span>
                  {lightSquare === preset.lightSquare && darkSquare === preset.darkSquare && (
                    <Check className="w-4 h-4 text-green-600" />
                  )}
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-3 h-3"
                      style={{
                        backgroundColor: i % 2 === 0 ? preset.lightSquare : preset.darkSquare,
                      }}
                    />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button onClick={handleApply} className="flex-1">
            Apply Theme
          </Button>
          <Button onClick={handleReset} variant="outline">
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
