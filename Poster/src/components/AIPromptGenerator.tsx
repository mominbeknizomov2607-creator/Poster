import React, { useState } from 'react';
import { Lightbulb, Sparkles, Copy, Check, RefreshCw, Wand2, ArrowRight } from 'lucide-react';
import { AIPromptResult } from '../types';

interface AIPromptGeneratorProps {
  onUsePromptForCreator: (promptText: string) => void;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const AIPromptGenerator: React.FC<AIPromptGeneratorProps> = ({
  onUsePromptForCreator,
  showToast,
}) => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIPromptResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGeneratePrompt = async () => {
    if (!topic.trim()) {
      showToast('Please enter a poster topic or prompt idea', 'error');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/generate-design-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();

      if (data.success) {
        setResult(data);
        showToast('AI design prompt generated!', 'success');
      } else {
        throw new Error('Prompt generation error');
      }
    } catch (err: any) {
      console.error(err);
      showToast('Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    if (!result?.prompt) return;
    navigator.clipboard.writeText(result.prompt);
    setCopied(true);
    showToast('Prompt copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-16 max-w-3xl mx-auto">
      {/* Title */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/20">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>AI Image & Design Prompt Studio</span>
        </div>
        <h1 className="text-3xl font-black text-white">
          Generate Design Prompts
        </h1>
        <p className="text-zinc-400 text-sm max-w-lg mx-auto">
          Convert simple concepts into rich, expert image-generation and poster layout prompts with art styles, lighting, and color palette suggestions.
        </p>
      </div>

      {/* Input Box */}
      <div className="bg-[#121215] p-6 rounded-3xl border border-[#27272a] shadow-xl space-y-4">
        <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
          Topic / Concept Idea
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder='e.g. "IT kurslari uchun zamonaviy reklama", "Coffee shop discount banner"'
            className="flex-1 px-4 py-3.5 rounded-2xl bg-[#18181b] border border-[#27272a] text-sm text-white outline-none focus:border-amber-500 placeholder:text-zinc-500"
          />
          <button
            disabled={loading}
            onClick={handleGeneratePrompt}
            className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-lg flex items-center justify-center gap-2 shrink-0 disabled:opacity-50 transition-all"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>Generate Prompt</span>
          </button>
        </div>
      </div>

      {/* Output Card */}
      {result && (
        <div className="bg-[#121215] p-6 rounded-3xl border border-amber-500/40 shadow-xl space-y-6 animate-in fade-in">
          {/* Main Prompt */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Generated Master Design Prompt:
              </span>
              <button
                onClick={handleCopyPrompt}
                className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold flex items-center gap-1.5 border border-zinc-700"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Prompt'}</span>
              </button>
            </div>
            <div className="p-4 rounded-2xl bg-[#09090b] border border-[#27272a] text-xs font-mono leading-relaxed text-zinc-200">
              {result.prompt}
            </div>
          </div>

          {/* Negative Prompt */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase text-zinc-400">
              Negative Prompt (Exclusions):
            </span>
            <p className="p-3 rounded-xl bg-[#18181b] text-xs font-mono text-zinc-400 border border-[#27272a]">
              {result.negativePrompt}
            </p>
          </div>

          {/* Styles & Colors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#27272a]">
            <div>
              <span className="text-[10px] font-bold uppercase text-zinc-400">
                Suggested Art Style:
              </span>
              <p className="text-xs font-bold text-white mt-1">
                {result.suggestedStyle}
              </p>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase text-zinc-400">
                Recommended Palette:
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                {result.suggestedColors?.map((c, i) => (
                  <div
                    key={i}
                    className="w-5 h-5 rounded-full border border-black/30"
                    style={{ backgroundColor: c }}
                    title={c}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase text-zinc-400">
                Suggested Typography:
              </span>
              <p className="text-xs font-bold text-indigo-400 mt-1 truncate">
                {result.suggestedFonts?.join(', ')}
              </p>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-2">
            <button
              onClick={() => onUsePromptForCreator(result.prompt)}
              className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs shadow-lg flex items-center justify-center gap-2"
            >
              <Wand2 className="w-4 h-4" />
              <span>Use Prompt in AI Poster Creator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
