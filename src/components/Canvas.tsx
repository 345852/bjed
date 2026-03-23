import { useState, useRef, useEffect } from 'react';
import canvasImage from 'figma:asset/3872732ed7ca94158305204c8f0e591180ddc3e8.png';

export function Canvas() {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      setScale((prev) => Math.min(Math.max(prev * delta, 0.1), 3));
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && e.shiftKey)) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="flex-1 bg-[#0a0a0a] flex items-center justify-center p-6 overflow-auto relative"
      ref={containerRef}
      onWheel={handleWheel}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <div
        ref={canvasRef}
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          cursor: isDragging ? 'grabbing' : 'grab',
        }}
        onMouseDown={handleMouseDown}
      >
        {/* 画布内容 */}
        <div className="relative bg-black border border-violet-500/50 shadow-2xl">
          <img
            src={canvasImage}
            alt="Game UI"
            className="w-full h-full object-cover select-none"
            draggable={false}
          />
          
          {/* 画布四角控制点 */}
          <div className="absolute -top-1 -left-1 w-2 h-2 bg-violet-500 rounded-full"></div>
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-violet-500 rounded-full"></div>
          <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-violet-500 rounded-full"></div>
          <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-violet-500 rounded-full"></div>
        </div>
      </div>

      {/* 缩放指示器 */}
      <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded text-gray-400 text-sm">
        {Math.round(scale * 100)}%
      </div>
    </div>
  );
}