import React, { useState, useRef } from 'react';
import { PosterDesign, PosterElement, BackgroundConfig } from '../../types';
import { PosterCanvas } from './PosterCanvas';
import { EditorSidebar } from './EditorSidebar';
import { InspectorPanel } from './InspectorPanel';
import { AIAssistantModal } from './AIAssistantModal';
import { ExportModal } from '../ExportModal';
import { saveDesign } from '../../utils/storage';
import {
  ArrowLeft,
  Save,
  Download,
  Sparkles,
  Check,
  Undo2,
  Maximize2,
} from 'lucide-react';

interface PosterEditorProps {
  initialPoster: PosterDesign;
  onBack: () => void;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const PosterEditor: React.FC<PosterEditorProps> = ({
  initialPoster,
  onBack,
  showToast,
}) => {
  const [poster, setPoster] = useState<PosterDesign>(initialPoster);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const canvasRef = useRef<HTMLDivElement | null>(null);

  const selectedElement = poster.elements.find((el) => el.id === selectedElementId) || null;

  // Add Element
  const handleAddElement = (newElement: Omit<PosterElement, 'id'>) => {
    const id = `el-${Date.now()}`;
    const elementWithId: PosterElement = { ...newElement, id };
    setPoster((prev) => ({
      ...prev,
      elements: [...prev.elements, elementWithId],
    }));
    setSelectedElementId(id);
    setIsSaved(false);
  };

  // Update Element
  const handleUpdateElement = (id: string, updates: Partial<PosterElement>) => {
    setPoster((prev) => ({
      ...prev,
      elements: prev.elements.map((el) => (el.id === id ? { ...el, ...updates } : el)),
    }));
    setIsSaved(false);
  };

  // Delete Element
  const handleDeleteElement = (id: string) => {
    setPoster((prev) => ({
      ...prev,
      elements: prev.elements.filter((el) => el.id !== id),
    }));
    if (selectedElementId === id) setSelectedElementId(null);
    setIsSaved(false);
  };

  // Duplicate Element
  const handleDuplicateElement = (id: string) => {
    const target = poster.elements.find((el) => el.id === id);
    if (!target) return;

    const dupId = `el-${Date.now()}`;
    const duplicated: PosterElement = {
      ...target,
      id: dupId,
      x: Math.min(90, target.x + 5),
      y: Math.min(90, target.y + 5),
      zIndex: target.zIndex + 1,
    };

    setPoster((prev) => ({
      ...prev,
      elements: [...prev.elements, duplicated],
    }));
    setSelectedElementId(dupId);
    showToast('Element duplicated', 'info');
  };

  // Background update
  const handleUpdateBackground = (bg: BackgroundConfig) => {
    setPoster((prev) => ({ ...prev, background: bg }));
    setIsSaved(false);
  };

  // Save poster
  const handleSave = () => {
    saveDesign(poster);
    setIsSaved(true);
    showToast('Poster design saved to My Designs!', 'success');
  };

  // Apply AI assistant improvement
  const handleApplyAIImprovement = (advice: string, suggestedChanges: any) => {
    setPoster((prev) => {
      let updatedElements = [...prev.elements];
      if (suggestedChanges?.addedElements) {
        updatedElements = [...updatedElements, ...suggestedChanges.addedElements];
      }
      return {
        ...prev,
        elements: updatedElements,
        background: suggestedChanges?.background || prev.background,
      };
    });
    setIsSaved(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#09090b] flex flex-col overflow-hidden select-none">
      {/* Editor Top Bar */}
      <div className="h-14 border-b border-[#27272a] bg-[#121215] px-4 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-[#18181b] border border-[#27272a] text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={poster.title}
            onChange={(e) => {
              setPoster((prev) => ({ ...prev, title: e.target.value }));
              setIsSaved(false);
            }}
            className="bg-transparent text-sm font-extrabold text-white outline-none border-b border-transparent focus:border-indigo-500 max-w-[200px] sm:max-w-xs truncate"
          />

          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            {poster.format}
          </span>
        </div>

        {/* Center AI Polish Action */}
        <button
          onClick={() => setIsAiModalOpen(true)}
          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-purple-500/20"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
          <span>AI Assistant</span>
        </button>

        {/* Right Save / Export Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleSave}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              isSaved
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-[#18181b] border border-[#27272a] hover:bg-zinc-800 text-white'
            }`}
          >
            {isSaved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>

          <button
            onClick={() => setIsExportModalOpen(true)}
            className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-indigo-500/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Body */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Assets Sidebar */}
        <EditorSidebar
          onAddElement={handleAddElement}
          onUpdateBackground={handleUpdateBackground}
          currentBackground={poster.background}
          showToast={showToast}
        />

        {/* Center Interactive Poster Canvas */}
        <div className="flex-1 bg-[#09090b] flex flex-col justify-between overflow-hidden">
          <PosterCanvas
            poster={poster}
            selectedElementId={selectedElementId}
            onSelectElement={setSelectedElementId}
            onUpdateElement={handleUpdateElement}
            onDeleteElement={handleDeleteElement}
            onDuplicateElement={handleDuplicateElement}
            canvasRef={canvasRef}
          />
        </div>

        {/* Right Element Inspector Panel */}
        <InspectorPanel
          selectedElement={selectedElement}
          onUpdateElement={handleUpdateElement}
          onDeleteElement={handleDeleteElement}
          onDuplicateElement={handleDuplicateElement}
        />
      </div>

      {/* AI Assistant Modal */}
      <AIAssistantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        poster={poster}
        onApplyImprovement={handleApplyAIImprovement}
        showToast={showToast}
      />

      {/* Export Download Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        poster={poster}
        canvasRef={canvasRef}
        showToast={showToast}
      />
    </div>
  );
};
