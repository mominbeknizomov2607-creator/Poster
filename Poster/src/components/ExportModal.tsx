import React, { useState } from 'react';
import { Download, X, FileImage, FileText, CheckCircle2, Sparkles } from 'lucide-react';
import { toPng, toJpeg, toBlob } from 'html-to-image';
import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';
import { PosterDesign } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  poster: PosterDesign;
  canvasRef: React.RefObject<HTMLDivElement | null>;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  poster,
  canvasRef,
  showToast,
}) => {
  const [format, setFormat] = useState<'png' | 'jpg' | 'webp' | 'pdf'>('png');
  const [scale, setScale] = useState<number>(2);
  const [exporting, setExporting] = useState(false);

  if (!isOpen) return null;

  const handleDownload = async () => {
    if (!canvasRef.current) {
      showToast('Canvas not found for rendering export', 'error');
      return;
    }

    setExporting(true);

    try {
      const node = canvasRef.current;
      const fileName = `${poster.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_poster`;

      if (format === 'png') {
        const dataUrl = await toPng(node, { pixelRatio: scale });
        triggerDownload(dataUrl, `${fileName}.png`);
      } else if (format === 'jpg') {
        const dataUrl = await toJpeg(node, { pixelRatio: scale, quality: 0.95 });
        triggerDownload(dataUrl, `${fileName}.jpg`);
      } else if (format === 'webp') {
        const blob = await toBlob(node, { pixelRatio: scale });
        if (blob) {
          const url = URL.createObjectURL(blob);
          triggerDownload(url, `${fileName}.webp`);
        }
      } else if (format === 'pdf') {
        const dataUrl = await toPng(node, { pixelRatio: scale });
        const pdf = new jsPDF({
          orientation: poster.height > poster.width ? 'portrait' : 'landscape',
          unit: 'px',
          format: [poster.width, poster.height],
        });
        pdf.addImage(dataUrl, 'PNG', 0, 0, poster.width, poster.height);
        pdf.save(`${fileName}.pdf`);
      }

      // Confetti burst
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });

      showToast(`Successfully downloaded ${format.toUpperCase()} poster!`, 'success');
      onClose();
    } catch (err: any) {
      console.error('Export error:', err);
      showToast('Export failed. Please try again.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const triggerDownload = (url: string, filename: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#09090b]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#121215] border border-[#27272a] rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-6 text-white">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Export Poster
              </h3>
              <p className="text-xs text-zinc-400">Download high resolution graphics</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Format Selector */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
            Export File Format
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'png', name: 'PNG Image', desc: 'High quality lossless' },
              { id: 'jpg', name: 'JPG Photo', desc: 'Compressed web image' },
              { id: 'webp', name: 'WebP Graphics', desc: 'Next-gen web format' },
              { id: 'pdf', name: 'PDF Document', desc: 'Vector print ready' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFormat(f.id as any)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  format === f.id
                    ? 'border-indigo-500 bg-indigo-950/40 text-indigo-400 font-bold'
                    : 'border-[#27272a] bg-[#18181b] text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <p className="text-xs font-bold uppercase">{f.name}</p>
                <p className="text-[10px] opacity-75">{f.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Quality Scale */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
            Resolution Quality
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: 1, label: 'Standard (1x)' },
              { val: 2, label: 'HD Ultra (2x)' },
              { val: 3, label: '4K Print (3x)' },
            ].map((s) => (
              <button
                key={s.val}
                onClick={() => setScale(s.val)}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  scale === s.val
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-[#18181b] border-[#27272a] text-zinc-300 hover:border-zinc-700'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Download Action */}
        <div className="pt-2">
          <button
            disabled={exporting}
            onClick={handleDownload}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 active:scale-98 transition-all disabled:opacity-50"
          >
            {exporting ? (
              <span>Rendering Poster...</span>
            ) : (
              <>
                <Download className="w-5 h-5" />
                <span>Download Poster ({format.toUpperCase()})</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
