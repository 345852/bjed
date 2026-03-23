import { useState } from 'react';
import { ChevronDown, FolderOpen, ChevronRight } from 'lucide-react';

export function TopBar() {
  const [width, setWidth] = useState('1920');
  const [height, setHeight] = useState('1080');
  const [layer, setLayer] = useState('组队');

  return (
    <div className="h-11 bg-[#1a1a1a] border-b border-[#2a2a2a] flex items-center justify-between px-4 select-none">
      {/* 左侧 - 画布尺寸 */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <span className="text-gray-400 text-sm">画布尺寸</span>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
            className="w-20 bg-[#1a1a1a] text-gray-300 text-sm px-3 py-1.5 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500 text-center"
          />
          <span className="text-gray-500 text-sm">/</span>
          <input
            type="text"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-20 bg-[#1a1a1a] text-gray-300 text-sm px-3 py-1.5 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500 text-center"
          />
        </div>
      </div>

      {/* 中间 - 文件路径 */}
      <div className="flex-1 flex items-center justify-center gap-1.5 px-4 min-w-0">
        <FolderOpen className="w-4 h-4 text-violet-500 flex-shrink-0" />
        <div className="flex items-center gap-1.5 text-sm truncate">
          <span className="text-gray-500">我的项目</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
          <span className="text-gray-500">场景资源</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
          <span className="text-gray-300 font-medium">地图场景_V1.psd</span>
        </div>
      </div>

      {/* 右侧 - 图层选择 */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <span className="text-gray-400 text-sm">图层</span>
        <div className="relative">
          <select
            value={layer}
            onChange={(e) => setLayer(e.target.value)}
            className="appearance-none bg-[#1a1a1a] text-gray-300 text-sm pl-3 pr-8 py-1.5 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500 cursor-pointer min-w-[80px]"
          >
            <option>组队</option>
            <option>单人</option>
            <option>多人</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}