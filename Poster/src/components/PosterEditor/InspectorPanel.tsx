import React from 'react';
import { PosterElement } from '../../types';
import { FONT_FAMILIES } from '../../utils/constants';
import {
  Trash2,
  Copy,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  Layers,
  Palette,
  Sliders,
} from 'lucide-react';

interface InspectorPanelProps {
  selectedElement: PosterElement | null;
  onUpdateElement: (id: string, updates: Partial<PosterElement>) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  selectedElement,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
}) => {
  if (!selectedElement) {
    return (
      <div className="w-80 border-l border-[#27272a] bg-[#121215] p-6 flex flex-col items-center justify-center text-center text-zinc-400 shrink-0">
        <Sliders className="w-10 h-10 mb-2 opacity-50 text-indigo-400" />
        <p className="text-sm font-bold text-zinc-200">
          No element selected
        </p>
        <p className="text-xs text-zinc-400 mt-1 max-w-xs">
          Click any text, badge, shape, or image on the poster canvas to inspect and edit properties.
        </p>
      </div>
    );
  }

  return (
    <div className="w-80 border-l border-[#27272a] bg-[#121215] p-4 overflow-y-auto space-y-6 shrink-0 text-white">
      {/* Element Header & Actions */}
      <div className="flex items-center justify-between border-b border-[#27272a] pb-3">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            {selectedElement.type}
          </span>
          <h3 className="text-xs font-bold mt-1 text-zinc-200">
            Element Inspector
          </h3>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onDuplicateElement(selectedElement.id)}
            title="Duplicate"
            className="p-1.5 rounded-lg bg-[#18181b] border border-[#27272a] hover:bg-zinc-800 text-zinc-300"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDeleteElement(selectedElement.id)}
            title="Delete"
            className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* TEXT SPECIFIC CONTROLS */}
      {(selectedElement.type === 'text' || selectedElement.type === 'badge') && (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Text Content
            </label>
            <textarea
              rows={2}
              value={selectedElement.content}
              onChange={(e) =>
                onUpdateElement(selectedElement.id, { content: e.target.value })
              }
              className="w-full p-2.5 rounded-xl bg-[#18181b] text-xs text-white border border-[#27272a] outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Font Family */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold uppercase text-zinc-400">
                Font Family
              </label>
              <select
                value={selectedElement.fontFamily || 'Montserrat, sans-serif'}
                onChange={(e) =>
                  onUpdateElement(selectedElement.id, { fontFamily: e.target.value })
                }
                className="w-full px-2 py-1.5 rounded-xl bg-[#18181b] text-xs text-white border border-[#27272a] outline-none"
              >
                {FONT_FAMILIES.map((f) => (
                  <option key={f.name} value={f.value} className="bg-[#18181b] text-white">
                    {f.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Font Size */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold uppercase text-zinc-400">
                Font Size ({selectedElement.fontSize || 20}px)
              </label>
              <input
                type="range"
                min={10}
                max={120}
                value={selectedElement.fontSize || 20}
                onChange={(e) =>
                  onUpdateElement(selectedElement.id, {
                    fontSize: Number(e.target.value),
                  })
                }
                className="w-full accent-indigo-600"
              />
            </div>
          </div>

          {/* Text Alignment & Formatting */}
          <div className="flex items-center justify-between border-t border-b border-[#27272a] py-3">
            <div className="flex items-center gap-1 bg-[#18181b] p-1 rounded-xl border border-[#27272a]">
              <button
                onClick={() =>
                  onUpdateElement(selectedElement.id, { textAlign: 'left' })
                }
                className={`p-1.5 rounded-lg ${
                  selectedElement.textAlign === 'left'
                    ? 'bg-indigo-600 text-white'
                    : 'text-zinc-400'
                }`}
              >
                <AlignLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  onUpdateElement(selectedElement.id, { textAlign: 'center' })
                }
                className={`p-1.5 rounded-lg ${
                  selectedElement.textAlign === 'center'
                    ? 'bg-indigo-600 text-white'
                    : 'text-zinc-400'
                }`}
              >
                <AlignCenter className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  onUpdateElement(selectedElement.id, { textAlign: 'right' })
                }
                className={`p-1.5 rounded-lg ${
                  selectedElement.textAlign === 'right'
                    ? 'bg-indigo-600 text-white'
                    : 'text-zinc-400'
                }`}
              >
                <AlignRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  onUpdateElement(selectedElement.id, {
                    textTransform:
                      selectedElement.textTransform === 'uppercase'
                        ? 'none'
                        : 'uppercase',
                  })
                }
                className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold ${
                  selectedElement.textTransform === 'uppercase'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-[#18181b] text-zinc-400 border border-[#27272a]'
                }`}
              >
                AA
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COLORS & STYLING */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Colors & Appearance
        </h4>

        <div className="grid grid-cols-2 gap-3">
          {/* Text Color */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold uppercase text-zinc-400">
              Text Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={selectedElement.textColor || '#ffffff'}
                onChange={(e) =>
                  onUpdateElement(selectedElement.id, { textColor: e.target.value })
                }
                className="w-8 h-8 rounded-lg cursor-pointer border-0 p-0"
              />
              <span className="text-xs font-mono text-zinc-300">{selectedElement.textColor}</span>
            </div>
          </div>

          {/* Background Color */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold uppercase text-zinc-400">
              Background Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={selectedElement.backgroundColor || '#000000'}
                onChange={(e) =>
                  onUpdateElement(selectedElement.id, {
                    backgroundColor: e.target.value,
                  })
                }
                className="w-8 h-8 rounded-lg cursor-pointer border-0 p-0"
              />
              <span className="text-xs font-mono text-zinc-300">
                {selectedElement.backgroundColor || 'None'}
              </span>
            </div>
          </div>
        </div>

        {/* Border Radius */}
        <div className="space-y-1">
          <label className="block text-[11px] font-bold uppercase text-zinc-400">
            Border Radius ({selectedElement.borderRadius || 0}px)
          </label>
          <input
            type="range"
            min={0}
            max={50}
            value={selectedElement.borderRadius || 0}
            onChange={(e) =>
              onUpdateElement(selectedElement.id, {
                borderRadius: Number(e.target.value),
              })
            }
            className="w-full accent-indigo-600"
          />
        </div>
      </div>

      {/* DIMENSIONS & POSITIONS */}
      <div className="space-y-4 border-t border-[#27272a] pt-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Position & Layer
        </h4>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] text-zinc-400">Position X (%)</label>
            <input
              type="number"
              value={selectedElement.x}
              onChange={(e) =>
                onUpdateElement(selectedElement.id, { x: Number(e.target.value) })
              }
              className="w-full px-2 py-1 rounded bg-[#18181b] text-xs text-white border border-[#27272a]"
            />
          </div>
          <div>
            <label className="block text-[10px] text-zinc-400">Position Y (%)</label>
            <input
              type="number"
              value={selectedElement.y}
              onChange={(e) =>
                onUpdateElement(selectedElement.id, { y: Number(e.target.value) })
              }
              className="w-full px-2 py-1 rounded bg-[#18181b] text-xs text-white border border-[#27272a]"
            />
          </div>
          <div>
            <label className="block text-[10px] text-zinc-400">Width (%)</label>
            <input
              type="number"
              value={selectedElement.width}
              onChange={(e) =>
                onUpdateElement(selectedElement.id, { width: Number(e.target.value) })
              }
              className="w-full px-2 py-1 rounded bg-[#18181b] text-xs text-white border border-[#27272a]"
            />
          </div>
          <div>
            <label className="block text-[10px] text-zinc-400">Height (%)</label>
            <input
              type="number"
              value={selectedElement.height}
              onChange={(e) =>
                onUpdateElement(selectedElement.id, { height: Number(e.target.value) })
              }
              className="w-full px-2 py-1 rounded bg-[#18181b] text-xs text-white border border-[#27272a]"
            />
          </div>
        </div>

        {/* Layer order */}
        <div className="flex items-center justify-between bg-[#18181b] border border-[#27272a] p-2 rounded-xl">
          <span className="text-xs font-bold text-zinc-200">
            Z-Index Layer: {selectedElement.zIndex}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() =>
                onUpdateElement(selectedElement.id, {
                  zIndex: selectedElement.zIndex + 1,
                })
              }
              className="p-1 rounded bg-indigo-600 text-white"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() =>
                onUpdateElement(selectedElement.id, {
                  zIndex: Math.max(1, selectedElement.zIndex - 1),
                })
              }
              className="p-1 rounded bg-indigo-600 text-white"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
