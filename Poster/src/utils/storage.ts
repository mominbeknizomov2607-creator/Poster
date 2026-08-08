import { PosterDesign } from '../types';
import { PRESET_TEMPLATES } from '../data/templates';

const SAVED_DESIGNS_KEY = 'ai_poster_maker_designs';
const FAVORITES_KEY = 'ai_poster_maker_favorites';
const STATS_KEY = 'ai_poster_maker_stats';

export interface UserStats {
  totalDesignsCreated: number;
  aiGenerationsCount: number;
}

export function getSavedDesigns(): PosterDesign[] {
  try {
    const data = localStorage.getItem(SAVED_DESIGNS_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to parse saved designs:', e);
    return [];
  }
}

export function saveDesign(design: PosterDesign): PosterDesign[] {
  const existing = getSavedDesigns();
  const index = existing.findIndex((d) => d.id === design.id);
  
  let updated: PosterDesign[];
  if (index >= 0) {
    updated = [...existing];
    updated[index] = { ...design, updatedAt: new Date().toISOString() };
  } else {
    updated = [{ ...design, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }, ...existing];
    incrementStats('design');
  }

  localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteDesign(id: string): PosterDesign[] {
  const existing = getSavedDesigns();
  const updated = existing.filter((d) => d.id !== id);
  localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(updated));
  return updated;
}

export function duplicateDesign(id: string): PosterDesign | null {
  const existing = getSavedDesigns();
  const target = existing.find((d) => d.id === id);
  if (!target) return null;

  const duplicated: PosterDesign = {
    ...target,
    id: `poster-copy-${Date.now()}`,
    title: `${target.title} (Copy)`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  saveDesign(duplicated);
  return duplicated;
}

export function getUserStats(): UserStats {
  try {
    const data = localStorage.getItem(STATS_KEY);
    if (!data) return { totalDesignsCreated: getSavedDesigns().length, aiGenerationsCount: 3 };
    return JSON.parse(data);
  } catch (e) {
    return { totalDesignsCreated: 0, aiGenerationsCount: 0 };
  }
}

export function incrementStats(type: 'design' | 'ai') {
  const current = getUserStats();
  if (type === 'design') {
    current.totalDesignsCreated += 1;
  } else if (type === 'ai') {
    current.aiGenerationsCount += 1;
  }
  localStorage.setItem(STATS_KEY, JSON.stringify(current));
}

export function getFavoriteTemplateIds(): string[] {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : ['tpl-restaurant-1', 'tpl-tech-courses'];
  } catch (e) {
    return [];
  }
}

export function toggleFavoriteTemplate(id: string): string[] {
  const favorites = getFavoriteTemplateIds();
  const exists = favorites.includes(id);
  const updated = exists ? favorites.filter((f) => f !== id) : [...favorites, id];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  return updated;
}
