import React, { useState } from 'react';
import { Sparkles, Wand2, X, RefreshCw, CheckCircle2 } from 'lucide-react';
import { PosterDesign } from '../../types';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  poster: PosterDesign;
  onApplyImprovement: (advice: string, suggestedChanges: any) => void;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  poster,
  onApplyImprovement,
  showToast,
}) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultAdvice, setResultAdvice] = useState<string | null>(null);
  const [suggestedChanges, setSuggestedChanges] = useState<any>(null);

  if (!isOpen) return null;

  const quickPrompts = [
    'Bu posterimni yanada professional qil 🚀',
    'Ranglarini zamonaviyroq va jozibali qil 🎨',
    'Tipografiya va matn o‘lchamlarini muvozanatla ✍️',
    'Yangi aksiyaviy badge va chegirma elementi qo‘sh 🏷️',
  ];

  const handleImprove = async (promptToUse?: string) => {
    const finalPrompt = promptToUse || prompt;
    if (!finalPrompt.trim()) {
      showToast('AIsistenga savol yoki ko‘rsatma yozing', 'error');
      return;
    }

    setLoading(true);
    setResultAdvice(null);
    setSuggestedChanges(null);

    try {
      const response = await fetch('/api/ai-improve-poster', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: finalPrompt,
          currentPoster: poster,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResultAdvice(data.advice);
        setSuggestedChanges(data.suggestedChanges);
        showToast('AI design recommendations ready!', 'success');
      } else {
        throw new Error('AI assistant response error');
      }
    } catch (err: any) {
      console.error(err);
      showToast('Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (resultAdvice && suggestedChanges) {
      onApplyImprovement(resultAdvice, suggestedChanges);
      showToast('AI improvements applied to poster canvas!', 'success');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#09090b]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#121215] border border-[#27272a] rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 text-white">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                AI Design Assistant
              </h3>
              <p className="text-xs text-zinc-400">
                Ask AI to polish layout, balance contrast, or add accent badges
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Area */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
            Design Instruction
          </label>
          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder='e.g. "Bu posterimni yanada professional qil" or "Ranglarini zamonaviyroq qil"'
            className="w-full p-3.5 rounded-2xl bg-[#18181b] border border-[#27272a] text-xs text-white outline-none focus:border-indigo-500 placeholder:text-zinc-500"
          />

          {/* Quick suggestions */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {quickPrompts.map((qp, i) => (
              <button
                key={i}
                onClick={() => {
                  setPrompt(qp);
                  handleImprove(qp);
                }}
                className="px-2.5 py-1 rounded-xl bg-[#18181b] border border-[#27272a] hover:bg-purple-500/10 text-zinc-300 hover:text-purple-400 text-[11px] font-medium transition-colors"
              >
                {qp}
              </button>
            ))}
          </div>
        </div>

        {/* Advice Output Box */}
        {loading ? (
          <div className="p-6 rounded-2xl bg-purple-950/20 border border-purple-500/30 text-center space-y-2">
            <RefreshCw className="w-6 h-6 animate-spin text-purple-400 mx-auto" />
            <p className="text-xs font-bold text-zinc-200">
              AI is reviewing your canvas composition...
            </p>
          </div>
        ) : resultAdvice ? (
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-3">
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>AI Recommendation:</span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed font-medium">
              {resultAdvice}
            </p>
          </div>
        ) : null}

        {/* Action Controls */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#27272a]">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-[#18181b] border border-[#27272a] text-zinc-300 text-xs font-bold hover:bg-zinc-800"
          >
            Cancel
          </button>

          {resultAdvice ? (
            <button
              onClick={handleApply}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-extrabold shadow-lg flex items-center gap-1.5"
            >
              <Wand2 className="w-4 h-4" />
              <span>Apply AI Improvements</span>
            </button>
          ) : (
            <button
              disabled={loading}
              onClick={() => handleImprove()}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-extrabold shadow-lg flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Analyze & Suggest</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
