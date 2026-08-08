import React, { useState, useEffect } from 'react';
import {
  FolderKanban,
  Search,
  Wand2,
  Star,
  Check,
  Tag,
  Sparkles,
} from 'lucide-react';
import { Template, CategoryType } from '../types';
import { PRESET_TEMPLATES } from '../data/templates';
import { POSTER_CATEGORIES } from '../utils/constants';
import { getFavoriteTemplateIds, toggleFavoriteTemplate } from '../utils/storage';

interface TemplatesGalleryProps {
  onUseTemplate: (template: Template) => void;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const TemplatesGallery: React.FC<TemplatesGalleryProps> = ({
  onUseTemplate,
  showToast,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    setFavoriteIds(getFavoriteTemplateIds());
  }, []);

  const handleToggleFav = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = toggleFavoriteTemplate(id);
    setFavoriteIds(updated);
    showToast(
      updated.includes(id) ? 'Added to favorites' : 'Removed from favorites',
      'info'
    );
  };

  const filteredTemplates = PRESET_TEMPLATES.filter((t) => {
    const matchesCategory =
      selectedCategory === 'All' || t.category === selectedCategory;
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Title */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold border border-indigo-500/20">
          <FolderKanban className="w-3.5 h-3.5" />
          <span>Professional Template Gallery</span>
        </div>
        <h1 className="text-3xl font-black text-white">
          Ready-to-Use Poster Templates
        </h1>
        <p className="text-zinc-400 text-sm max-w-xl">
          Choose from professionally designed templates across restaurant discounts, tech bootcamps, sports tournaments, and business summits.
        </p>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder='Search templates (e.g. "restaurant", "sale", "sport")...'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#121215] border border-[#27272a] text-xs font-medium text-white outline-none focus:border-indigo-500 placeholder:text-zinc-500 shadow-sm"
          />
        </div>

        {/* Categories Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all border ${
              selectedCategory === 'All'
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                : 'bg-[#121215] text-zinc-400 border-[#27272a] hover:border-indigo-500/50 hover:text-white'
            }`}
          >
            All Templates
          </button>

          {POSTER_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all border ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                  : 'bg-[#121215] text-zinc-400 border-[#27272a] hover:border-indigo-500/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border border-[#27272a] bg-[#121215] space-y-3">
          <FolderKanban className="w-10 h-10 mx-auto text-zinc-500 opacity-50" />
          <h3 className="text-sm font-bold text-zinc-200">
            No templates found matching "{searchQuery}"
          </h3>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="text-xs font-bold text-indigo-400 hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => {
            const isFav = favoriteIds.includes(template.id);

            return (
              <div
                key={template.id}
                onClick={() => onUseTemplate(template)}
                className="group relative rounded-3xl border border-[#27272a] bg-[#121215] overflow-hidden shadow-sm hover:shadow-2xl hover:border-indigo-500/50 transition-all cursor-pointer flex flex-col"
              >
                {/* Visual Banner */}
                <div
                  className={`aspect-square w-full bg-gradient-to-r ${template.previewGradient} p-6 flex flex-col justify-between text-white relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-[10px] font-black tracking-wider uppercase border border-white/20">
                      {template.category}
                    </span>
                    <button
                      onClick={(e) => handleToggleFav(template.id, e)}
                      className={`p-2 rounded-full backdrop-blur-md transition-colors ${
                        isFav
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-black/40 text-white hover:bg-black/60'
                      }`}
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  <div className="space-y-2 z-10">
                    <h3 className="text-2xl font-black uppercase leading-tight drop-shadow-md">
                      {template.title}
                    </h3>
                    <p className="text-xs text-white/90 line-clamp-2">
                      {template.description}
                    </p>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#09090b]/80 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-extrabold text-xs shadow-xl flex items-center gap-2 transform group-hover:scale-105 transition-transform">
                      <Wand2 className="w-4 h-4 text-purple-600" />
                      <span>Customize in Editor</span>
                    </button>
                  </div>
                </div>

                {/* Footer details */}
                <div className="p-4 bg-[#121215] border-t border-[#27272a] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {template.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-medium text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-indigo-400 shrink-0">
                    {template.format}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
