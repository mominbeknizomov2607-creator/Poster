import { FormatOption, CategoryType, DesignStyle } from '../types';

export const FORMAT_OPTIONS: FormatOption[] = [
  {
    id: '1:1',
    name: 'Instagram Post',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    iconName: 'Square',
  },
  {
    id: '9:16',
    name: 'Instagram Story / Reel',
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    iconName: 'Smartphone',
  },
  {
    id: '16:9',
    name: 'YouTube Thumbnail',
    width: 1280,
    height: 720,
    aspectRatio: '16:9',
    iconName: 'Tv',
  },
  {
    id: '1.91:1',
    name: 'Facebook Post',
    width: 1200,
    height: 630,
    aspectRatio: '1.91:1',
    iconName: 'Layout',
  },
  {
    id: '1:1.41',
    name: 'A4 Printable Poster',
    width: 1240,
    height: 1754,
    aspectRatio: '1:1.41',
    iconName: 'FileText',
  },
  {
    id: 'custom',
    name: 'Custom Size',
    width: 800,
    height: 800,
    aspectRatio: 'Custom',
    iconName: 'Maximize2',
  },
];

export const POSTER_CATEGORIES: CategoryType[] = [
  'Advertisement',
  'Event',
  'Business',
  'Education',
  'Social Media',
  'Sale',
  'Restaurant',
  'Birthday',
  'Sports',
  'Technology',
];

export const DESIGN_STYLES: DesignStyle[] = [
  'Modern',
  'Minimal',
  'Creative',
  'Bold',
  'Elegant',
  'Cyberpunk',
  'Retro',
];

export const FONT_FAMILIES = [
  { name: 'Plus Jakarta Sans', value: 'Plus Jakarta Sans, sans-serif' },
  { name: 'Montserrat', value: 'Montserrat, sans-serif' },
  { name: 'Playfair Display', value: 'Playfair Display, serif' },
  { name: 'Inter', value: 'Inter, sans-serif' },
  { name: 'Oswald', value: 'Oswald, sans-serif' },
  { name: 'Poppins', value: 'Poppins, sans-serif' },
  { name: 'Bebas Neue', value: 'Bebas Neue, sans-serif' },
  { name: 'Cinzel', value: 'Cinzel, serif' },
];

export const COLOR_PALETTES = [
  { name: 'Vibrant Neon', colors: ['#0f172a', '#38bdf8', '#f59e0b', '#ef4444', '#ffffff'] },
  { name: 'Luxury Gold', colors: ['#1c1917', '#eab308', '#fef08a', '#d6d3d1', '#000000'] },
  { name: 'Cyber Cyberpunk', colors: ['#090514', '#06b6d4', '#a855f7', '#f43f5e', '#ffffff'] },
  { name: 'Clean Emerald', colors: ['#022c22', '#10b981', '#6ee7b7', '#f0fdf4', '#0f172a'] },
  { name: 'Sunset Warmth', colors: ['#4c0519', '#f43f5e', '#fb923c', '#fef08a', '#ffffff'] },
  { name: 'Corporate Indigo', colors: ['#0f172a', '#4338ca', '#818cf8', '#e0e7ff', '#ffffff'] },
];

export const PRESET_STICKERS = [
  '🔥 SPECIAL OFFER',
  '⚡ FLASH SALE',
  '⭐ TOP RATED',
  '🎯 REGISTER NOW',
  '🏆 CHAMPIONSHIP',
  '🎉 JOIN US TODAY',
  '🏷️ 50% DISCOUNT',
  '🚀 LIMITED SEATS',
];

export const PRESET_ICONS = [
  'Sparkles',
  'Flame',
  'Star',
  'ShoppingBag',
  'Utensils',
  'Calendar',
  'Award',
  'Zap',
  'CheckCircle2',
  'Percent',
  'Heart',
  'Globe',
  'Phone',
  'MapPin',
  'Tag',
  'Clock',
  'UserCheck',
  'Gift',
  'ShieldCheck',
  'Crown',
];
