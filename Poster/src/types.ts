export type AspectRatioType = '1:1' | '9:16' | '16:9' | '1.91:1' | '1:1.41' | 'custom';

export interface FormatOption {
  id: AspectRatioType;
  name: string;
  width: number;
  height: number;
  aspectRatio: string;
  iconName: string;
}

export type CategoryType =
  | 'Advertisement'
  | 'Event'
  | 'Business'
  | 'Education'
  | 'Social Media'
  | 'Sale'
  | 'Restaurant'
  | 'Birthday'
  | 'Sports'
  | 'Technology';

export type DesignStyle = 'Modern' | 'Minimal' | 'Creative' | 'Bold' | 'Elegant' | 'Cyberpunk' | 'Retro';

export type ElementType = 'text' | 'shape' | 'badge' | 'icon' | 'image' | 'sticker';

export interface PosterElement {
  id: string;
  type: ElementType;
  content: string; // text string, image URL, or icon name
  x: number; // percentage (0-100) or pixels relative to canvas
  y: number; // percentage (0-100) or pixels
  width: number; // percentage or px
  height: number; // percentage or px
  rotation?: number; // degrees
  zIndex: number;
  opacity?: number; // 0-1
  
  // Text specific
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string | number;
  fontStyle?: 'normal' | 'italic';
  textAlign?: 'left' | 'center' | 'right';
  textColor?: string;
  letterSpacing?: number;
  lineHeight?: number;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';

  // Shape / Box / Badge specific
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  borderStyle?: 'solid' | 'dashed' | 'dotted';
  boxShadow?: string;
  padding?: number;
  shapeType?: 'rectangle' | 'circle' | 'pill' | 'star' | 'badge' | 'line';

  // Image specific
  objectFit?: 'contain' | 'cover' | 'fill';
  filter?: {
    brightness?: number;
    contrast?: number;
    blur?: number;
    grayscale?: number;
  };
}

export interface BackgroundConfig {
  type: 'color' | 'gradient' | 'image' | 'pattern';
  color?: string;
  gradient?: {
    type: 'linear' | 'radial';
    colors: string[];
    angle?: number;
  };
  imageUrl?: string;
  patternType?: 'grid' | 'dots' | 'lines' | 'mesh' | 'waves' | 'none';
  overlayColor?: string;
  overlayOpacity?: number;
}

export interface PosterDesign {
  id: string;
  title: string;
  category: CategoryType;
  format: AspectRatioType;
  customWidth?: number;
  customHeight?: number;
  width: number;
  height: number;
  style: DesignStyle;
  background: BackgroundConfig;
  elements: PosterElement[];
  createdAt: string;
  updatedAt: string;
  thumbnailUrl?: string;
  promptUsed?: string;
  isFavorite?: boolean;
}

export interface DesignVariation {
  id: string;
  styleName: string; // 'Modern', 'Minimal', 'Creative'
  description: string;
  background: BackgroundConfig;
  elements: PosterElement[];
}

export interface Template {
  id: string;
  title: string;
  category: CategoryType;
  description: string;
  format: AspectRatioType;
  width: number;
  height: number;
  tags: string[];
  design: Omit<PosterDesign, 'id' | 'createdAt' | 'updatedAt'>;
  previewGradient: string;
}

export interface AIPromptResult {
  prompt: string;
  negativePrompt: string;
  suggestedStyle: string;
  suggestedColors: string[];
  suggestedFonts: string[];
}

export interface AIImprovementResponse {
  advice: string;
  suggestedChanges: {
    background?: BackgroundConfig;
    modifiedElements?: Partial<PosterElement>[];
    addedElements?: PosterElement[];
  };
}
