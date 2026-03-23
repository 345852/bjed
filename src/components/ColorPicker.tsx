import { useState, useEffect } from 'react';
import { Pipette } from 'lucide-react';

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
}

export function ColorPicker({ color, onChange }: ColorPickerProps) {
  const [hue, setHue] = useState(0);
  const [saturation, setSaturation] = useState(100);
  const [lightness, setLightness] = useState(50);
  const [alpha, setAlpha] = useState(100);
  const [isPickingColor, setIsPickingColor] = useState(false);

  useEffect(() => {
    // Parse hex color to HSL
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

      switch (max) {
        case r:
          h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
          break;
        case g:
          h = ((b - r) / d + 2) / 6;
          break;
        case b:
          h = ((r - g) / d + 4) / 6;
          break;
      }
    }

    setHue(Math.round(h * 360));
    setSaturation(Math.round(s * 100));
    setLightness(Math.round(l * 100));
  }, [color]);

  const hslToHex = (h: number, s: number, l: number) => {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color)
        .toString(16)
        .padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
  };

  const handleSaturationLightnessChange = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(e.clientY - rect.top, rect.height));
    const newSaturation = Math.round((x / rect.width) * 100);
    const newLightness = Math.round(100 - (y / rect.height) * 100);
    setSaturation(newSaturation);
    setLightness(newLightness);
    onChange(hslToHex(hue, newSaturation, newLightness));
  };

  const handleHueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHue = parseInt(e.target.value);
    setHue(newHue);
    onChange(hslToHex(newHue, saturation, lightness));
  };

  const handleAlphaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAlpha(parseInt(e.target.value));
  };

  const handleEyeDropper = async () => {
    // @ts-ignore - EyeDropper API may not be in TypeScript types yet
    if (!window.EyeDropper) {
      alert('您的浏览器不支持取色器功能');
      return;
    }

    try {
      setIsPickingColor(true);
      // @ts-ignore
      const eyeDropper = new window.EyeDropper();
      const result = await eyeDropper.open();
      onChange(result.sRGBHex);
      setIsPickingColor(false);
    } catch (err) {
      setIsPickingColor(false);
      // User cancelled the operation
    }
  };

  // Preset colors
  const presets = [
    '#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF',
    '#FFFF00', '#FF00FF', '#00FFFF', '#808080', '#C0C0C0',
    '#800000', '#808000', '#008000', '#800080', '#008080', '#000080',
  ];

  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-3 shadow-xl w-60">
      {/* Saturation & Lightness Picker */}
      <div
        className="relative w-full h-32 mb-3 rounded cursor-crosshair"
        style={{
          background: `linear-gradient(to bottom, transparent, black), 
                       linear-gradient(to right, white, hsl(${hue}, 100%, 50%))`,
        }}
        onMouseDown={(e) => {
          handleSaturationLightnessChange(e);
          const handleMove = (moveEvent: MouseEvent) => {
            handleSaturationLightnessChange(moveEvent as any);
          };
          const handleUp = () => {
            document.removeEventListener('mousemove', handleMove);
            document.removeEventListener('mouseup', handleUp);
          };
          document.addEventListener('mousemove', handleMove);
          document.addEventListener('mouseup', handleUp);
        }}
      >
        {/* Cursor */}
        <div
          className="absolute w-4 h-4 border-2 border-white rounded-full shadow-lg pointer-events-none"
          style={{
            left: `${saturation}%`,
            top: `${100 - lightness}%`,
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      {/* Hue Slider */}
      <div className="mb-3">
        <label className="text-gray-400 text-xs mb-1.5 block">色相</label>
        <input
          type="range"
          min="0"
          max="360"
          value={hue}
          onChange={handleHueChange}
          className="w-full h-2 rounded appearance-none cursor-pointer"
          style={{
            background: 'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)',
          }}
        />
      </div>

      {/* Alpha Slider */}
      <div className="mb-3">
        <label className="text-gray-400 text-xs mb-1.5 block">透明度</label>
        <input
          type="range"
          min="0"
          max="100"
          value={alpha}
          onChange={handleAlphaChange}
          className="w-full h-2 bg-gradient-to-r from-transparent to-gray-400 rounded appearance-none cursor-pointer"
        />
      </div>

      {/* Color Preview & Hex Input */}
      <div className="flex items-center gap-2 mb-3">
        <div
          className="w-10 h-10 rounded border border-[#2a2a2a] flex-shrink-0"
          style={{ backgroundColor: color }}
        />
        <input
          type="text"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-[#0f0f0f] text-gray-300 text-xs px-2 py-2 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
        />
        <button
          onClick={handleEyeDropper}
          disabled={isPickingColor}
          className={`p-2 rounded border border-[#2a2a2a] transition-colors ${
            isPickingColor
              ? 'bg-violet-500 text-white'
              : 'bg-[#0f0f0f] text-gray-400 hover:bg-[#252525] hover:text-violet-400'
          }`}
          title="取色器"
        >
          <Pipette className="w-4 h-4" />
        </button>
      </div>

      {/* Preset Colors */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">预设颜色</label>
        <div className="grid grid-cols-8 gap-1">
          {presets.map((preset) => (
            <button
              key={preset}
              onClick={() => onChange(preset)}
              className="w-6 h-6 rounded border border-[#2a2a2a] hover:border-violet-500 transition-colors"
              style={{ backgroundColor: preset }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}