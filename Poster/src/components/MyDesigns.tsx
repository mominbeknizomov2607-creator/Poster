import React, { useState, useEffect } from 'react';
import {
  FileText,
  Search,
  Plus,
  Edit3,
  Copy,
  Trash2,
  Download,
  Calendar,
  Sparkles,
  Check,
} from 'lucide-react';
import { PosterDesign } from '../types';
import {
  getSavedDesigns,
  deleteDesign,
  duplicateDesign,
  saveDesign,
} from '../utils/storage';

interface MyDesignsProps {
  onOpenEditor: (design: PosterDesign) => void;
  onStartNew: () => void;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const MyDesigns: React.FC<MyDesignsProps> = ({
  onOpenEditor,
  onStartNew,
  showToast,
}) => {
  const [savedDesigns, setSavedDesigns] = useState<PosterDesign[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameTitle, setRenameTitle] = useState('');

  useEffect(() => {
    setSavedDesigns(getSavedDesigns());
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Permanently delete this design?')) {
      const updated = deleteDesign(id);
      setSavedDesigns(updated);
      showToast('Poster deleted', 'info');
    }
  };

  const handleDuplicate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const dup = duplicateDesign(id);
    if (dup) {
      setSavedDesigns(getSavedDesigns());
      showToast('Poster duplicated', 'success');
    }
  };

  const handleStartRename = (design: PosterDesign, e: React.MouseEvent) => {
    e.stopPropagation();
    setRenamingId(design.id);
    setRenameTitle(design.title);
  };

  const handleSaveRename = (design: PosterDesign, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!renameTitle.trim()) return;
    const updated = { ...design, title: renameTitle };
    saveDesign(updated);
    setSavedDesigns(getSavedDesigns());
    setRenamingId(null);
    showToast('Poster renamed', 'success');
  };

  const filteredDesigns = savedDesigns.filter(
    (d) =>
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold border border-indigo-500/20">
            <FileText className="w-3.5 h-3.5" />
            <span>My Design Portfolio</span>
          </div>
          <h1 className="text-3xl font-black text-white">
            Saved Poster Projects
          </h1>
          <p className="text-zinc-400 text-sm">
            Manage, duplicate, edit, or download your custom posters anytime
          </p>
        </div>

        <button
          onClick={onStartNew}
          className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-500/20 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Poster</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          placeholder="Search saved designs by name or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#121215] border border-[#27272a] text-xs font-medium text-white outline-none focus:border-indigo-500 placeholder:text-zinc-500 shadow-sm"
        />
      </div>

      {/* Grid */}
      {filteredDesigns.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border border-dashed border-zinc-800 bg-[#121215]/50 space-y-4">
          <FileText className="w-12 h-12 mx-auto text-zinc-500 opacity-50" />
          <h3 className="text-base font-bold text-zinc-200">
            {savedDesigns.length === 0
              ? 'No saved designs yet'
              : `No posters matching "${searchQuery}"`}
          </h3>
          <p className="text-xs text-zinc-400 max-w-sm mx-auto">
            Generate a new poster or use a preset template to start building your collection.
          </p>
          <button
            onClick={onStartNew}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Poster</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredDesigns.map((design) => (
            <div
              key={design.id}
              onClick={() => onOpenEditor(design)}
              className="group relative rounded-3xl border border-[#27272a] bg-[#121215] overflow-hidden shadow-sm hover:shadow-2xl hover:border-indigo-500/50 transition-all cursor-pointer flex flex-col"
            >
              {/* Visual Box */}
              <div className="aspect-square relative w-full bg-[#09090b] p-4 flex items-center justify-center overflow-hidden">
                <div
                  className="w-full h-full rounded-2xl relative shadow-inner overflow-hidden flex flex-col justify-between p-4 text-white transition-transform group-hover:scale-105"
                  style={{
                    background:
                      design.background.type === 'gradient' && design.background.gradient
                        ? `linear-gradient(${design.background.gradient.angle || 135}deg, ${design.background.gradient.colors.join(', ')})`
                        : design.background.color || '#0f172a',
                  }}
                >
                  <span className="inline-block self-start px-2.5 py-1 rounded-full text-[10px] font-black bg-black/40 backdrop-blur-sm border border-white/20 uppercase">
                    {design.category}
                  </span>
                  <div className="space-y-1">
                    <p className="font-extrabold text-base line-clamp-2 uppercase">
                      {design.title}
                    </p>
                    <p className="text-[10px] text-zinc-300 font-medium">
                      {design.elements.length} Layers • {design.format}
                    </p>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#09090b]/80 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenEditor(design);
                    }}
                    className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Poster</span>
                  </button>
                  <button
                    onClick={(e) => handleDuplicate(design.id, e)}
                    title="Duplicate"
                    className="p-2 rounded-xl bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-700"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => handleDelete(design.id, e)}
                    title="Delete"
                    className="p-2 rounded-xl bg-rose-600/80 text-white hover:bg-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Title & Rename Area */}
              <div className="p-4 bg-[#121215] border-t border-[#27272a] space-y-1">
                {renamingId === design.id ? (
                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="text"
                      value={renameTitle}
                      onChange={(e) => setRenameTitle(e.target.value)}
                      className="flex-1 px-2 py-1 rounded bg-[#18181b] text-xs font-bold text-white outline-none border border-indigo-500"
                    />
                    <button
                      onClick={(e) => handleSaveRename(design, e)}
                      className="p-1 rounded bg-indigo-600 text-white"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <h4
                      onClick={(e) => handleStartRename(design, e)}
                      title="Click to rename"
                      className="text-xs font-bold text-white truncate max-w-[150px] hover:text-indigo-400"
                    >
                      {design.title}
                    </h4>
                    <span className="text-[10px] text-zinc-400">
                      {new Date(design.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
