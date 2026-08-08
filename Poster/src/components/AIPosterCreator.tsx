import React, { useState, useEffect } from 'react';
import {
  Wand2,
  Sparkles,
  Layout,
  Palette,
  Type as TypeIcon,
  Maximize2,
  Image as ImageIcon,
  Check,
  RefreshCw,
  ArrowRight,
  Upload,
  Layers,
  Flame,
} from 'lucide-react';
import {
  CategoryType,
  DesignStyle,
  AspectRatioType,
  DesignVariation,
  PosterDesign,
} from '../types';
import {
  POSTER_CATEGORIES,
  DESIGN_STYLES,
  FORMAT_OPTIONS,
  FONT_FAMILIES,
  COLOR_PALETTES,
} from '../utils/constants';
import { incrementStats } from '../utils/storage';

interface AIPosterCreatorProps {
  initialTopic?: string;
  onSelectDesign: (design: PosterDesign) => void;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const AIPosterCreator: React.FC<AIPosterCreatorProps> = ({
  initialTopic = '',
  onSelectDesign,
  showToast,
}) => {
  const [topic, setTopic] = useState(initialTopic);
  const [headline, setHeadline] = useState('');
  const [subtext, setSubtext] = useState('');
  const [category, setCategory] = useState<CategoryType>('Advertisement');
  const [style, setStyle] = useState<DesignStyle>('Modern');
  const [format, setFormat] = useState<AspectRatioType>('1:1');
  const [colorScheme, setColorScheme] = useState('Vibrant Neon');
  const [customImage, setCustomImage] = useState<string>('');

  const [loading, setLoading] = useState(false);
  const [variations, setVariations] = useState<DesignVariation[]>([]);

  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
    }
  }, [initialTopic]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/png', 'image/jpeg', 'image/webp', 'image/jpg'].includes(file.type)) {
      showToast('Please upload a valid PNG, JPG, JPEG, or WEBP image', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setCustomImage(reader.result as string);
      showToast('Custom image attached', 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!topic.trim()) {
      showToast('Please enter a poster topic or title prompt', 'error');
      return;
    }

    setLoading(true);
    setVariations([]);

    try {
      const response = await fetch('/api/generate-poster-designs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          headline: headline || topic,
          subtext,
          category,
          style,
          format,
          colorScheme,
          customImage,
        }),
      });

      const data = await response.json();

      if (data.success && data.variations && data.variations.length > 0) {
        setVariations(data.variations);
        incrementStats('ai');
        showToast('Generated 3 AI design variations!', 'success');
      } else {
        throw new Error('Failed to generate variations');
      }
    } catch (err: any) {
      console.error(err);
      showToast('Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleChooseVariation = (variation: DesignVariation) => {
    const formatOption = FORMAT_OPTIONS.find((f) => f.id === format) || FORMAT_OPTIONS[0];

    const posterDesign: PosterDesign = {
      id: `poster-${Date.now()}`,
      title: headline || topic || 'AI Generated Poster',
      category,
      format,
      width: formatOption.width,
      height: formatOption.height,
      style: variation.styleName as DesignStyle,
      background: variation.background,
      elements: variation.elements,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      promptUsed: topic,
    };

    onSelectDesign(posterDesign);
  };

  return (
    <div className="space-y-8 pb-16 max-w-6xl mx-auto">
      {/* Title */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold border border-purple-500/20">
          <Wand2 className="w-3.5 h-3.5" />
          <span>AI Poster Design Generator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">
          Generate Professional Posters
        </h1>
        <p className="text-zinc-400 text-sm max-w-xl mx-auto">
          Describe your idea below. AI will create 3 custom design variations (Modern, Minimal, Creative) tailored for your brand or event.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Controls Column - Bento Card Box */}
        <div className="lg:col-span-5 bg-[#121215] p-6 rounded-3xl border border-[#27272a] shadow-xl space-y-6">
          {/* Topic Input */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
              1. Poster Topic or Prompt *
            </label>
            <textarea
              id="poster-topic-input"
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder='e.g. "Restoran uchun chegirma reklamasi", "Futbol turniri", "Maktab tadbiri"'
              className="w-full p-3.5 rounded-2xl bg-[#18181b] border border-[#27272a] text-sm text-white focus:border-indigo-500 outline-none placeholder:text-zinc-500"
            />
          </div>

          {/* Headline & Subtext */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-zinc-400 uppercase">
                Headline Text
              </label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="e.g. 50% SPECIAL SALE"
                className="w-full px-3 py-2 rounded-xl bg-[#18181b] border border-[#27272a] text-xs text-white outline-none focus:border-indigo-500 placeholder:text-zinc-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-zinc-400 uppercase">
                Subtext / Details
              </label>
              <input
                type="text"
                value={subtext}
                onChange={(e) => setSubtext(e.target.value)}
                placeholder="e.g. Call +1 800 555 0192"
                className="w-full px-3 py-2 rounded-xl bg-[#18181b] border border-[#27272a] text-xs text-white outline-none focus:border-indigo-500 placeholder:text-zinc-500"
              />
            </div>
          </div>

          {/* Poster Category */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
              2. Poster Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {POSTER_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
                    category === cat
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                      : 'bg-[#18181b] text-zinc-400 border-[#27272a] hover:border-indigo-500/50 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Poster Format */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
              3. Format & Size
            </label>
            <div className="grid grid-cols-2 gap-2">
              {FORMAT_OPTIONS.slice(0, 4).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFormat(f.id)}
                  className={`p-2.5 rounded-xl text-left border transition-all ${
                    format === f.id
                      ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 font-bold'
                      : 'bg-[#18181b] border-[#27272a] text-zinc-400 hover:text-white'
                  }`}
                >
                  <p className="text-xs font-bold">{f.name}</p>
                  <p className="text-[10px] opacity-75">
                    {f.width} × {f.height} ({f.aspectRatio})
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Color Scheme */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
              4. Color Palette Style
            </label>
            <div className="grid grid-cols-2 gap-2">
              {COLOR_PALETTES.map((pal) => (
                <button
                  key={pal.name}
                  type="button"
                  onClick={() => setColorScheme(pal.name)}
                  className={`p-2 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                    colorScheme === pal.name
                      ? 'border-indigo-500 bg-indigo-950/40 text-indigo-300'
                      : 'border-[#27272a] bg-[#18181b] text-zinc-300'
                  }`}
                >
                  <span className="text-[11px] font-bold text-zinc-200">
                    {pal.name}
                  </span>
                  <div className="flex -space-x-1">
                    {pal.colors.slice(1, 4).map((c, i) => (
                      <div
                        key={i}
                        className="w-3.5 h-3.5 rounded-full border border-black/30"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Optional Image Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
              5. Image (Optional)
            </label>
            <div className="flex items-center gap-3">
              <label className="cursor-pointer px-4 py-2 rounded-xl bg-[#18181b] border border-[#27272a] text-xs font-bold text-zinc-300 hover:bg-zinc-800 flex items-center gap-2">
                <Upload className="w-4 h-4 text-indigo-400" />
                <span>Upload PNG / JPG</span>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/webp, image/jpg"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              {customImage && (
                <div className="flex items-center gap-2">
                  <img
                    src={customImage}
                    alt="Uploaded preview"
                    className="w-8 h-8 rounded object-cover border border-zinc-700"
                  />
                  <button
                    onClick={() => setCustomImage('')}
                    className="text-[10px] text-rose-400 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Generate Button */}
          <button
            id="generate-poster-action-btn"
            disabled={loading}
            onClick={handleGenerate}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-black text-sm shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-2 active:scale-98 transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin text-amber-300" />
                <span>Generating AI Designs...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>Generate 3 Design Variations</span>
              </>
            )}
          </button>
        </div>

        {/* Variations Preview Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">
                Design Variations
              </h2>
              <p className="text-xs text-zinc-400">
                {variations.length > 0
                  ? 'Select one of the 3 AI variations to launch in the editor'
                  : 'Fill in the prompt on the left and click Generate'}
              </p>
            </div>
            {variations.length > 0 && (
              <button
                onClick={handleGenerate}
                className="text-xs font-bold text-indigo-400 hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Regenerate</span>
              </button>
            )}
          </div>

          {loading ? (
            <div className="p-12 text-center rounded-3xl border border-dashed border-indigo-500/30 bg-indigo-950/20 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 animate-bounce">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-zinc-200">
                Analyzing layout hierarchy and color harmonies...
              </h3>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                AI is crafting Modern, Minimal, and Creative poster layouts with custom elements.
              </p>
            </div>
          ) : variations.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border border-[#27272a] bg-[#121215] space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500">
                <Layers className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-zinc-200">
                Ready to create poster magic?
              </h3>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                Enter your topic prompt e.g. "Restoran uchun chegirma reklamasi" and press Generate to see 3 live design options.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {variations.map((v) => (
                <div
                  key={v.id}
                  onClick={() => handleChooseVariation(v)}
                  className="group relative rounded-2xl border border-[#27272a] bg-[#121215] overflow-hidden shadow-md hover:border-indigo-500 transition-all cursor-pointer flex flex-col"
                >
                  {/* Badge */}
                  <div className="absolute top-3 left-3 z-20">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/80 text-white backdrop-blur-md border border-white/20">
                      {v.styleName}
                    </span>
                  </div>

                  {/* Canvas Preview Box */}
                  <div className="aspect-square relative w-full bg-[#09090b] p-4 flex items-center justify-center overflow-hidden">
                    <div
                      className="w-full h-full rounded-xl relative overflow-hidden flex flex-col justify-between p-3 text-white shadow-lg transition-transform group-hover:scale-105"
                      style={{
                        background:
                          v.background.type === 'gradient' && v.background.gradient
                            ? `linear-gradient(${v.background.gradient.angle || 135}deg, ${v.background.gradient.colors.join(', ')})`
                            : v.background.color || '#0f172a',
                      }}
                    >
                      {/* Render elements mockup */}
                      {v.elements.map((el) => (
                        <div
                          key={el.id}
                          className="absolute truncate"
                          style={{
                            left: `${el.x}%`,
                            top: `${el.y}%`,
                            width: `${el.width}%`,
                            height: `${el.height}%`,
                            fontSize: `${Math.max(10, (el.fontSize || 20) * 0.35)}px`,
                            fontWeight: el.fontWeight || 'normal',
                            color: el.textColor || '#ffffff',
                            backgroundColor: el.backgroundColor || 'transparent',
                            borderRadius: el.borderRadius ? `${el.borderRadius * 0.35}px` : '0',
                            textAlign: el.textAlign as any || 'left',
                            zIndex: el.zIndex,
                            border: el.borderColor ? `1px solid ${el.borderColor}` : 'none',
                          }}
                        >
                          {el.type === 'image' ? (
                            <img
                              src={el.content}
                              alt=""
                              className="w-full h-full object-cover rounded"
                            />
                          ) : (
                            el.content
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Hover Select Button */}
                    <div className="absolute inset-0 bg-[#09090b]/80 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-extrabold text-xs shadow-lg flex items-center gap-1.5 transform group-hover:scale-105 transition-transform">
                        <Check className="w-4 h-4 text-emerald-300" />
                        <span>Customize in Editor</span>
                      </button>
                    </div>
                  </div>

                  {/* Footer Description */}
                  <div className="p-3 bg-[#121215] border-t border-[#27272a] space-y-1">
                    <h4 className="text-xs font-bold text-white">
                      {v.styleName} Design
                    </h4>
                    <p className="text-[10px] text-zinc-400 line-clamp-2">{v.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
