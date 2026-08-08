import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Wand2,
  FolderKanban,
  FileText,
  Star,
  Plus,
  ArrowRight,
  TrendingUp,
  Download,
  Copy,
  Trash2,
  Edit3,
  Search,
} from 'lucide-react';
import { PosterDesign, Template } from '../types';
import { getSavedDesigns, getUserStats, deleteDesign, duplicateDesign, getFavoriteTemplateIds } from '../utils/storage';
import { PRESET_TEMPLATES } from '../data/templates';

interface DashboardProps {
  onStartCreator: (topicPrompt?: string) => void;
  onOpenEditor: (design: PosterDesign) => void;
  onUseTemplate: (template: Template) => void;
  onViewTemplates: () => void;
  onViewMyDesigns: () => void;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  onStartCreator,
  onOpenEditor,
  onUseTemplate,
  onViewTemplates,
  onViewMyDesigns,
  showToast,
}) => {
  const [savedDesigns, setSavedDesigns] = useState<PosterDesign[]>([]);
  const [stats, setStats] = useState({ totalDesignsCreated: 0, aiGenerationsCount: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    setSavedDesigns(getSavedDesigns());
    setStats(getUserStats());
    setFavoriteIds(getFavoriteTemplateIds());
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Delete this poster permanently?')) {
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

  const quickTopics = [
    'Restoran uchun chegirma reklamasi 🍕',
    'Futbol turniri ⚽',
    'Maktab tadbiri 🎓',
    'Yangi yil aksiyasi 🎉',
    'IT kurslari reklamasi 💻',
  ];

  const filteredDesigns = savedDesigns.filter(
    (d) =>
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const favoriteTemplates = PRESET_TEMPLATES.filter((t) => favoriteIds.includes(t.id));

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Header Banner - Bento Hero Box */}
      <div className="relative overflow-hidden rounded-3xl bg-[#121215] border border-[#27272a] p-8 sm:p-12 text-white shadow-2xl">
        {/* Glow ambient background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
            <span>AI Powered Graphic & Poster Generator</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
            Create Stunning Posters <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
              with AI
            </span>
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg font-medium leading-relaxed max-w-2xl">
            Turn your ideas into professional designs in seconds. Generate flyers, advertisements, social media graphics, and event posters effortlessly.
          </p>

          {/* Primary Action Button */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              id="hero-create-btn"
              onClick={() => onStartCreator()}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-400 hover:to-pink-400 text-white font-extrabold text-base shadow-xl shadow-indigo-500/20 active:scale-95 transition-all group"
            >
              <Wand2 className="w-5 h-5 text-amber-300 group-hover:rotate-12 transition-transform" />
              <span>Create Poster with AI</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-explore-templates-btn"
              onClick={onViewTemplates}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-bold text-base border border-zinc-700/80 transition-all backdrop-blur-sm"
            >
              <FolderKanban className="w-5 h-5 text-indigo-400" />
              <span>Browse Templates</span>
            </button>
          </div>

          {/* Quick Topic Prompts */}
          <div className="pt-4 border-t border-zinc-800 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Popular Quick Topics:
            </p>
            <div className="flex flex-wrap gap-2">
              {quickTopics.map((topic, i) => (
                <button
                  key={i}
                  onClick={() => onStartCreator(topic)}
                  className="px-3 py-1.5 rounded-xl bg-zinc-900/90 hover:bg-indigo-600/20 hover:border-indigo-500/50 text-zinc-300 hover:text-white text-xs font-medium border border-zinc-800 transition-all text-left"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Bento Grid Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-[#121215] p-5 rounded-2xl border border-[#27272a] shadow-sm hover:border-zinc-700/80 transition-all flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/20">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-white">
              {savedDesigns.length}
            </p>
            <p className="text-xs font-medium text-zinc-400">Total Designs</p>
          </div>
        </div>

        <div className="bg-[#121215] p-5 rounded-2xl border border-[#27272a] shadow-sm hover:border-zinc-700/80 transition-all flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/20">
            <Wand2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-white">
              {stats.aiGenerationsCount}
            </p>
            <p className="text-xs font-medium text-zinc-400">AI Generations</p>
          </div>
        </div>

        <div className="bg-[#121215] p-5 rounded-2xl border border-[#27272a] shadow-sm hover:border-zinc-700/80 transition-all flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-white">
              {favoriteTemplates.length}
            </p>
            <p className="text-xs font-medium text-zinc-400">Favorite Templates</p>
          </div>
        </div>

        <div className="bg-[#121215] p-5 rounded-2xl border border-[#27272a] shadow-sm hover:border-zinc-700/80 transition-all flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-white">
              100%
            </p>
            <p className="text-xs font-medium text-zinc-400">Quality Index</p>
          </div>
        </div>
      </div>

      {/* Search & Filter Bento Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#121215] p-4 rounded-2xl border border-[#27272a] shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search templates or posters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#18181b] border border-[#27272a] focus:border-indigo-500 text-xs font-medium text-white outline-none placeholder:text-zinc-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={() => onStartCreator()}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-2 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>New Design</span>
          </button>
        </div>
      </div>

      {/* Recent Designs Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Recent Designs</h2>
            <p className="text-xs text-zinc-400">
              Continue editing your previously created posters
            </p>
          </div>
          {savedDesigns.length > 0 && (
            <button
              onClick={onViewMyDesigns}
              className="text-xs font-bold text-indigo-400 hover:underline flex items-center gap-1"
            >
              <span>View All ({savedDesigns.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {filteredDesigns.length === 0 ? (
          <div className="p-8 text-center rounded-2xl border border-dashed border-zinc-800 bg-[#121215]/50 space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-zinc-900 flex items-center justify-center text-indigo-400">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-zinc-200">No posters yet</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              You haven't generated or saved any posters yet. Start by generating your first poster with AI!
            </p>
            <button
              onClick={() => onStartCreator()}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-2 shadow-md shadow-indigo-500/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Poster with AI</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredDesigns.slice(0, 4).map((design) => (
              <div
                key={design.id}
                onClick={() => onOpenEditor(design)}
                className="group relative rounded-2xl border border-[#27272a] bg-[#121215] overflow-hidden shadow-sm hover:shadow-2xl hover:border-indigo-500/50 transition-all cursor-pointer flex flex-col"
              >
                {/* Visual Preview Box */}
                <div className="aspect-square relative w-full bg-[#09090b] flex items-center justify-center p-4 overflow-hidden">
                  <div
                    className="w-full h-full rounded-xl relative shadow-inner overflow-hidden flex flex-col justify-between p-3 text-white transition-transform group-hover:scale-105"
                    style={{
                      background:
                        design.background.type === 'gradient' && design.background.gradient
                          ? `linear-gradient(${design.background.gradient.angle || 135}deg, ${design.background.gradient.colors.join(', ')})`
                          : design.background.color || '#0f172a',
                    }}
                  >
                    <span className="inline-block self-start px-2 py-0.5 rounded text-[10px] font-bold bg-black/50 backdrop-blur-sm border border-white/20 text-white">
                      {design.category}
                    </span>
                    <div className="space-y-1">
                      <p className="font-extrabold text-sm line-clamp-2 leading-tight uppercase">
                        {design.title}
                      </p>
                      <p className="text-[10px] text-zinc-300 font-medium">
                        {design.elements.length} Elements • {design.format}
                      </p>
                    </div>
                  </div>

                  {/* Hover Overlay Controls */}
                  <div className="absolute inset-0 bg-[#09090b]/80 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenEditor(design);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center gap-1 shadow"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={(e) => handleDuplicate(design.id, e)}
                      title="Duplicate"
                      className="p-1.5 rounded-lg bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-700"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(design.id, e)}
                      title="Delete"
                      className="p-1.5 rounded-lg bg-rose-600/80 text-white hover:bg-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Footer Info */}
                <div className="p-3 bg-[#121215] border-t border-[#27272a] flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white truncate max-w-[140px]">
                      {design.title}
                    </h4>
                    <p className="text-[10px] text-zinc-400">
                      Updated {new Date(design.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold text-indigo-400 px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-800/40">
                    {design.style}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Featured Preset Templates */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Popular Templates</h2>
            <p className="text-xs text-zinc-400">
              Ready-made layouts for restaurants, IT courses, sports, and business
            </p>
          </div>
          <button
            onClick={onViewTemplates}
            className="text-xs font-bold text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>Explore All Templates</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {PRESET_TEMPLATES.slice(0, 3).map((template) => (
            <div
              key={template.id}
              onClick={() => onUseTemplate(template)}
              className="group relative rounded-2xl border border-[#27272a] bg-[#121215] overflow-hidden shadow-sm hover:shadow-2xl hover:border-purple-500/50 transition-all cursor-pointer flex flex-col"
            >
              <div
                className={`aspect-video w-full bg-gradient-to-r ${template.previewGradient} p-6 flex flex-col justify-between text-white relative overflow-hidden`}
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-[10px] font-extrabold tracking-wider uppercase border border-white/20">
                    {template.category}
                  </span>
                  <span className="text-[10px] font-bold text-amber-300 bg-black/50 px-2 py-0.5 rounded border border-amber-500/30">
                    ★ Preset
                  </span>
                </div>

                <div className="space-y-1 z-10">
                  <h3 className="text-lg font-black leading-tight uppercase drop-shadow-md">
                    {template.title}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-1">{template.description}</p>
                </div>

                {/* Hover overlay button */}
                <div className="absolute inset-0 bg-[#09090b]/70 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="px-4 py-2 rounded-xl bg-white text-slate-900 font-extrabold text-xs shadow-lg flex items-center gap-1.5 transform group-hover:scale-105 transition-transform">
                    <Wand2 className="w-4 h-4 text-purple-600" />
                    <span>Use Template</span>
                  </button>
                </div>
              </div>

              <div className="p-3 bg-[#121215] flex items-center justify-between">
                <span className="text-xs text-zinc-400 font-medium">{template.format} Format</span>
                <span className="text-xs font-bold text-indigo-400">
                  Instant Edit →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
