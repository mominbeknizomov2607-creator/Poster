import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AIPosterCreator } from './components/AIPosterCreator';
import { TemplatesGallery } from './components/TemplatesGallery';
import { MyDesigns } from './components/MyDesigns';
import { AIPromptGenerator } from './components/AIPromptGenerator';
import { PosterEditor } from './components/PosterEditor/PosterEditor';
import { Toast } from './components/Toast';
import { PosterDesign, Template } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'creator' | 'templates' | 'mydesigns' | 'prompt-gen' | 'editor'
  >('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activePoster, setActivePoster] = useState<PosterDesign | null>(null);
  const [initialTopic, setInitialTopic] = useState<string>('');

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'info' | 'error'>('info');

  const showToast = (msg: string, type: 'success' | 'info' | 'error' = 'info') => {
    setToastMessage(msg);
    setToastType(type);
  };

  // Sync dark mode class on root HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handlers
  const handleStartCreator = (topicPrompt?: string) => {
    if (topicPrompt) setInitialTopic(topicPrompt);
    setActiveTab('creator');
  };

  const handleOpenEditor = (poster: PosterDesign) => {
    setActivePoster(poster);
    setActiveTab('editor');
  };

  const handleUseTemplate = (template: Template) => {
    const posterDesign: PosterDesign = {
      id: `poster-tpl-${Date.now()}`,
      title: template.design.title,
      category: template.design.category,
      format: template.design.format,
      width: template.design.width,
      height: template.design.height,
      style: template.design.style,
      background: template.design.background,
      elements: template.design.elements,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setActivePoster(posterDesign);
    setActiveTab('editor');
    showToast(`Loaded template "${template.title}" into editor`, 'success');
  };

  const handleUsePromptForCreator = (promptText: string) => {
    setInitialTopic(promptText);
    setActiveTab('creator');
    showToast('Prompt copied to AI Creator!', 'success');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans transition-colors selection:bg-indigo-500 selection:text-white">
      {/* Show header if not in full-screen editor mode */}
      {activeTab !== 'editor' && (
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onNewPosterClick={() => handleStartCreator()}
        />
      )}

      {/* Main View Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'dashboard' && (
          <Dashboard
            onStartCreator={handleStartCreator}
            onOpenEditor={handleOpenEditor}
            onUseTemplate={handleUseTemplate}
            onViewTemplates={() => setActiveTab('templates')}
            onViewMyDesigns={() => setActiveTab('mydesigns')}
            showToast={showToast}
          />
        )}

        {activeTab === 'creator' && (
          <AIPosterCreator
            initialTopic={initialTopic}
            onSelectDesign={(design) => {
              setActivePoster(design);
              setActiveTab('editor');
            }}
            showToast={showToast}
          />
        )}

        {activeTab === 'templates' && (
          <TemplatesGallery onUseTemplate={handleUseTemplate} showToast={showToast} />
        )}

        {activeTab === 'mydesigns' && (
          <MyDesigns
            onOpenEditor={handleOpenEditor}
            onStartNew={() => handleStartCreator()}
            showToast={showToast}
          />
        )}

        {activeTab === 'prompt-gen' && (
          <AIPromptGenerator
            onUsePromptForCreator={handleUsePromptForCreator}
            showToast={showToast}
          />
        )}

        {activeTab === 'editor' && activePoster && (
          <PosterEditor
            initialPoster={activePoster}
            onBack={() => setActiveTab('mydesigns')}
            showToast={showToast}
          />
        )}
      </main>

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        type={toastType}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}
