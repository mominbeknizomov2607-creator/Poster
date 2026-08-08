import React, { useState } from 'react';
import {
  Type,
  Square,
  Sparkles,
  Image as ImageIcon,
  Palette,
  Plus,
  Upload,
  Grid,
} from 'lucide-react';
import { PosterElement, BackgroundConfig } from '../../types';
import { PRESET_STICKERS, PRESET_ICONS, COLOR_PALETTES } from '../../utils/constants';

interface EditorSidebarProps {
  onAddElement: (element: Omit<PosterElement, 'id'>) => void;
  onUpdateBackground: (bg: BackgroundConfig) => void;
  currentBackground: BackgroundConfig;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const EditorSidebar: React.FC<EditorSidebarProps> = ({
  onAddElement,
  onUpdateBackground,
  currentBackground,
  showToast,
}) => {
  const [activeTool, setActiveTool] = useState<'text' | 'shapes' | 'stickers' | 'images' | 'bg'>('text');
  const [imageUrlInput, setImageUrlInput] = useState('');

  const handleAddHeading = () => {
    onAddElement({
      type: 'text',
      content: 'NEW HEADLINE',
      x: 10,
      y: 20,
      width: 80,
      height: 15,
      fontSize: 42,
      fontWeight: '900',
      textColor: '#ffffff',
      zIndex: 10,
    });
  };

  const handleAddSubheading = () => {
    onAddElement({
      type: 'text',
      content: 'Subheading text details go here',
      x: 10,
      y: 40,
      width: 80,
      height: 10,
      fontSize: 22,
      fontWeight: '700',
      textColor: '#e2e8f0',
      zIndex: 10,
    });
  };

  const handleAddBodyText = () => {
    onAddElement({
      type: 'text',
      content: 'Add your custom description, contact numbers, or event details here.',
      x: 10,
      y: 55,
      width: 80,
      height: 12,
      fontSize: 16,
      fontWeight: '400',
      textColor: '#cbd5e1',
      zIndex: 10,
    });
  };

  const handleAddShape = (shapeType: 'rectangle' | 'circle' | 'pill') => {
    onAddElement({
      type: 'shape',
      content: '',
      x: 20,
      y: 30,
      width: 40,
      height: 30,
      shapeType,
      backgroundColor: '#38bdf8',
      borderRadius: shapeType === 'circle' ? 999 : shapeType === 'pill' ? 50 : 16,
      zIndex: 2,
    });
  };

  const handleAddSticker = (stickerText: string) => {
    onAddElement({
      type: 'badge',
      content: stickerText,
      x: 20,
      y: 10,
      width: 45,
      height: 8,
      backgroundColor: '#f59e0b',
      textColor: '#0f172a',
      borderRadius: 50,
      fontSize: 16,
      fontWeight: '900',
      textAlign: 'center',
      zIndex: 15,
    });
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      onAddElement({
        type: 'image',
        content: reader.result as string,
        x: 15,
        y: 25,
        width: 70,
        height: 40,
        borderRadius: 16,
        objectFit: 'cover',
        zIndex: 5,
      });
      showToast('Image added to poster', 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    onAddElement({
      type: 'image',
      content: imageUrlInput,
      x: 15,
      y: 25,
      width: 70,
      height: 40,
      borderRadius: 16,
      objectFit: 'cover',
      zIndex: 5,
    });
    setImageUrlInput('');
    showToast('Image URL inserted', 'success');
  };

  return (
    <div className="w-80 border-r border-[#27272a] bg-[#121215] flex flex-col h-full shrink-0">
      {/* Tool Categories Nav */}
      <div className="flex items-center justify-around p-2 border-b border-[#27272a] bg-[#09090b]/50">
        <button
          onClick={() => setActiveTool('text')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold transition-all ${
            activeTool === 'text'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
          }`}
        >
          <Type className="w-4 h-4" />
          <span>Text</span>
        </button>

        <button
          onClick={() => setActiveTool('shapes')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold transition-all ${
            activeTool === 'shapes'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
          }`}
        >
          <Square className="w-4 h-4" />
          <span>Shapes</span>
        </button>

        <button
          onClick={() => setActiveTool('stickers')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold transition-all ${
            activeTool === 'stickers'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Badges</span>
        </button>

        <button
          onClick={() => setActiveTool('images')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold transition-all ${
            activeTool === 'images'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Upload</span>
        </button>

        <button
          onClick={() => setActiveTool('bg')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold transition-all ${
            activeTool === 'bg'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Canvas BG</span>
        </button>
      </div>

      {/* Tool Details Panel */}
      <div className="p-4 overflow-y-auto space-y-5 flex-1">
        {/* TEXT TOOL */}
        {activeTool === 'text' && (
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Add Typography
            </h3>
            <button
              onClick={handleAddHeading}
              className="w-full p-3 rounded-xl bg-[#18181b] hover:bg-indigo-500/10 border border-[#27272a] hover:border-indigo-500/50 text-left transition-all flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-black text-white uppercase">
                  Add Headline
                </p>
                <p className="text-[10px] text-zinc-400">Large bold title style</p>
              </div>
              <Plus className="w-4 h-4 text-indigo-400" />
            </button>

            <button
              onClick={handleAddSubheading}
              className="w-full p-3 rounded-xl bg-[#18181b] hover:bg-indigo-500/10 border border-[#27272a] hover:border-indigo-500/50 text-left transition-all flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-bold text-white">
                  Add Subheading
                </p>
                <p className="text-[10px] text-zinc-400">Medium section header</p>
              </div>
              <Plus className="w-4 h-4 text-indigo-400" />
            </button>

            <button
              onClick={handleAddBodyText}
              className="w-full p-3 rounded-xl bg-[#18181b] hover:bg-indigo-500/10 border border-[#27272a] hover:border-indigo-500/50 text-left transition-all flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-medium text-zinc-200">
                  Add Body Text
                </p>
                <p className="text-[10px] text-zinc-400 font-normal">Paragraph details</p>
              </div>
              <Plus className="w-4 h-4 text-indigo-400" />
            </button>
          </div>
        )}

        {/* SHAPES TOOL */}
        {activeTool === 'shapes' && (
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Add Graphic Containers
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleAddShape('rectangle')}
                className="p-4 rounded-xl bg-[#18181b] hover:border-indigo-500 border border-[#27272a] flex flex-col items-center gap-2"
              >
                <div className="w-10 h-8 bg-indigo-500 rounded-md" />
                <span className="text-xs font-bold text-zinc-200">
                  Rectangle
                </span>
              </button>

              <button
                onClick={() => handleAddShape('circle')}
                className="p-4 rounded-xl bg-[#18181b] hover:border-indigo-500 border border-[#27272a] flex flex-col items-center gap-2"
              >
                <div className="w-9 h-9 bg-purple-500 rounded-full" />
                <span className="text-xs font-bold text-zinc-200">Circle</span>
              </button>

              <button
                onClick={() => handleAddShape('pill')}
                className="p-4 rounded-xl bg-[#18181b] hover:border-indigo-500 border border-[#27272a] flex flex-col items-center gap-2 col-span-2"
              >
                <div className="w-24 h-6 bg-pink-500 rounded-full" />
                <span className="text-xs font-bold text-zinc-200">
                  Pill Badge Container
                </span>
              </button>
            </div>
          </div>
        )}

        {/* STICKERS & BADGES TOOL */}
        {activeTool === 'stickers' && (
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Preset Badges & Callouts
            </h3>
            <div className="space-y-2">
              {PRESET_STICKERS.map((st, i) => (
                <button
                  key={i}
                  onClick={() => handleAddSticker(st)}
                  className="w-full p-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-black flex items-center justify-between"
                >
                  <span>{st}</span>
                  <Plus className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* IMAGES TOOL */}
        {activeTool === 'images' && (
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Upload Custom Image
            </h3>

            <label className="cursor-pointer w-full p-6 rounded-2xl border-2 border-dashed border-indigo-500/40 bg-indigo-950/20 hover:bg-indigo-950/40 text-center flex flex-col items-center gap-2">
              <Upload className="w-8 h-8 text-indigo-400" />
              <p className="text-xs font-bold text-zinc-200">
                Click to upload image file
              </p>
              <p className="text-[10px] text-zinc-400">PNG, JPG, WEBP formats</p>
              <input
                type="file"
                accept="image/png, image/jpeg, image/webp"
                onChange={handleImageFileUpload}
                className="hidden"
              />
            </label>

            <div className="space-y-2 pt-2 border-t border-[#27272a]">
              <p className="text-xs font-bold text-zinc-300">
                Or insert Image URL:
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="https://..."
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl bg-[#18181b] text-xs border border-[#27272a] text-white outline-none focus:border-indigo-500 placeholder:text-zinc-500"
                />
                <button
                  onClick={handleAddImageUrl}
                  className="px-3 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}

        {/* BACKGROUND TOOL */}
        {activeTool === 'bg' && (
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Background Color Gradients
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {COLOR_PALETTES.map((pal) => (
                <button
                  key={pal.name}
                  onClick={() =>
                    onUpdateBackground({
                      type: 'gradient',
                      gradient: {
                        type: 'linear',
                        colors: [pal.colors[0], pal.colors[1], pal.colors[2]],
                        angle: 135,
                      },
                      patternType: currentBackground.patternType || 'grid',
                    })
                  }
                  className="p-3 rounded-xl border border-[#27272a] bg-[#18181b] text-left space-y-1.5 hover:border-indigo-500"
                >
                  <p className="text-[11px] font-bold text-zinc-200">
                    {pal.name}
                  </p>
                  <div
                    className="w-full h-4 rounded-md"
                    style={{
                      background: `linear-gradient(135deg, ${pal.colors[0]}, ${pal.colors[1]})`,
                    }}
                  />
                </button>
              ))}
            </div>

            <div className="space-y-2 pt-2 border-t border-[#27272a]">
              <p className="text-xs font-bold text-zinc-300">
                Pattern Overlay:
              </p>
              <div className="grid grid-cols-3 gap-2">
                {['none', 'grid', 'dots'].map((pat) => (
                  <button
                    key={pat}
                    onClick={() =>
                      onUpdateBackground({
                        ...currentBackground,
                        patternType: pat as any,
                      })
                    }
                    className={`py-2 rounded-xl text-xs font-bold capitalize border ${
                      currentBackground.patternType === pat
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-[#18181b] text-zinc-300 border-[#27272a]'
                    }`}
                  >
                    {pat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
