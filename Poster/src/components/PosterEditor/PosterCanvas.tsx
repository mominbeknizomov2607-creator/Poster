import React, { useRef, useState } from 'react';
import { PosterDesign, PosterElement } from '../../types';
import { Trash2, Copy, ArrowUp, ArrowDown, RotateCw } from 'lucide-react';

interface PosterCanvasProps {
  poster: PosterDesign;
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElement: (id: string, updates: Partial<PosterElement>) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
  canvasRef: React.RefObject<HTMLDivElement | null>;
}

export const PosterCanvas: React.FC<PosterCanvasProps> = ({
  poster,
  selectedElementId,
  onSelectElement,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
  canvasRef,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [elementStartPos, setElementStartPos] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent, element: PosterElement) => {
    e.stopPropagation();
    onSelectElement(element.id);
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setElementStartPos({ x: element.x, y: element.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !selectedElementId || !canvasRef.current) return;

    const canvasRect = canvasRef.current.getBoundingClientRect();
    const deltaX = ((e.clientX - dragStart.x) / canvasRect.width) * 100;
    const deltaY = ((e.clientY - dragStart.y) / canvasRect.height) * 100;

    const newX = Math.max(0, Math.min(95, elementStartPos.x + deltaX));
    const newY = Math.max(0, Math.min(95, elementStartPos.y + deltaY));

    onUpdateElement(selectedElementId, {
      x: Number(newX.toFixed(2)),
      y: Number(newY.toFixed(2)),
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Determine aspect ratio class / styling
  const getAspectRatioStyle = () => {
    switch (poster.format) {
      case '9:16':
        return { aspectRatio: '9 / 16', maxWidth: '420px' };
      case '16:9':
        return { aspectRatio: '16 / 9', maxWidth: '720px' };
      case '1.91:1':
        return { aspectRatio: '1.91 / 1', maxWidth: '680px' };
      case '1:1.41':
        return { aspectRatio: '1 / 1.41', maxWidth: '480px' };
      case '1:1':
      default:
        return { aspectRatio: '1 / 1', maxWidth: '560px' };
    }
  };

  const bg = poster.background;
  const backgroundStyle: React.CSSProperties = {
    background:
      bg.type === 'gradient' && bg.gradient
        ? `linear-gradient(${bg.gradient.angle || 135}deg, ${bg.gradient.colors.join(', ')})`
        : bg.color || '#0f172a',
  };

  return (
    <div
      className="w-full h-full flex items-center justify-center p-4 sm:p-8 overflow-auto select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onClick={() => onSelectElement(null)}
    >
      {/* Outer Poster Container */}
      <div
        ref={canvasRef}
        id="poster-export-container"
        style={{
          ...getAspectRatioStyle(),
          ...backgroundStyle,
        }}
        className="relative w-full h-auto rounded-2xl shadow-2xl overflow-hidden border border-slate-700/50 transition-all"
      >
        {/* Optional Pattern Overlay */}
        {bg.patternType === 'grid' && (
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        )}
        {bg.patternType === 'dots' && (
          <div className="absolute inset-0 bg-[radial-gradient(#80808020_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        )}

        {/* Optional Background Overlay */}
        {bg.overlayColor && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundColor: bg.overlayColor,
              opacity: bg.overlayOpacity || 0.1,
            }}
          />
        )}

        {/* Background Image if present */}
        {bg.imageUrl && (
          <img
            src={bg.imageUrl}
            alt="Poster Background"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        )}

        {/* Render Canvas Elements */}
        {poster.elements.map((element) => {
          const isSelected = element.id === selectedElementId;

          return (
            <div
              key={element.id}
              onMouseDown={(e) => handleMouseDown(e, element)}
              style={{
                position: 'absolute',
                left: `${element.x}%`,
                top: `${element.y}%`,
                width: `${element.width}%`,
                height: `${element.height}%`,
                zIndex: element.zIndex,
                transform: element.rotation ? `rotate(${element.rotation}deg)` : 'none',
                opacity: element.opacity ?? 1,
              }}
              className={`group cursor-move transition-shadow ${
                isSelected
                  ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-transparent shadow-lg'
                  : 'hover:ring-1 hover:ring-indigo-400/60'
              }`}
            >
              {/* Element Content Render */}
              <div
                className="w-full h-full flex items-center overflow-hidden"
                style={{
                  justifyContent:
                    element.textAlign === 'center'
                      ? 'center'
                      : element.textAlign === 'right'
                      ? 'flex-end'
                      : 'flex-start',
                  fontSize: element.fontSize ? `${element.fontSize}px` : undefined,
                  fontFamily: element.fontFamily || 'inherit',
                  fontWeight: element.fontWeight || 'normal',
                  fontStyle: element.fontStyle || 'normal',
                  color: element.textColor || '#ffffff',
                  backgroundColor: element.backgroundColor || 'transparent',
                  borderColor: element.borderColor || 'transparent',
                  borderWidth: element.borderWidth ? `${element.borderWidth}px` : '0',
                  borderRadius: element.borderRadius ? `${element.borderRadius}px` : '0',
                  padding: element.padding ? `${element.padding}px` : '0',
                  textAlign: element.textAlign || 'left',
                  letterSpacing: element.letterSpacing ? `${element.letterSpacing}px` : 'normal',
                  lineHeight: element.lineHeight || 'normal',
                  textTransform: element.textTransform || 'none',
                }}
              >
                {element.type === 'image' ? (
                  <img
                    src={element.content}
                    alt="Poster asset"
                    style={{
                      objectFit: element.objectFit || 'cover',
                      borderRadius: element.borderRadius ? `${element.borderRadius}px` : '0',
                      filter: element.filter
                        ? `brightness(${element.filter.brightness || 100}%) contrast(${
                            element.filter.contrast || 100
                          }%) blur(${element.filter.blur || 0}px)`
                        : 'none',
                    }}
                    className="w-full h-full"
                  />
                ) : (
                  <span className="w-full whitespace-pre-wrap break-words">
                    {element.content}
                  </span>
                )}
              </div>

              {/* Quick Actions overlay on selected element */}
              {isSelected && (
                <div className="absolute -top-10 left-0 flex items-center gap-1 bg-slate-900 text-white p-1 rounded-lg shadow-xl text-xs z-50">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicateElement(element.id);
                    }}
                    title="Duplicate"
                    className="p-1 hover:bg-slate-800 rounded text-slate-200"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onUpdateElement(element.id, {
                        zIndex: element.zIndex + 1,
                      });
                    }}
                    title="Bring Forward"
                    className="p-1 hover:bg-slate-800 rounded text-slate-200"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onUpdateElement(element.id, {
                        zIndex: Math.max(1, element.zIndex - 1),
                      });
                    }}
                    title="Send Backward"
                    className="p-1 hover:bg-slate-800 rounded text-slate-200"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteElement(element.id);
                    }}
                    title="Delete"
                    className="p-1 hover:bg-rose-600 rounded text-rose-300 hover:text-white"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
