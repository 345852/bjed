import { useState } from 'react';
import { ChevronDown, ChevronRight, Edit } from 'lucide-react';
import { ColorPicker } from './ColorPicker';

export function PropertiesPanel() {
  const [expandedSections, setExpandedSections] = useState({
    basic: true,
    position: true,
    rotation: true,
    scale: true,
    image: true,
  });
  
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [imageColor, setImageColor] = useState('#FFFFFF');

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="w-64 bg-black border-l border-[#2a2a2a] flex flex-col overflow-hidden">
      {/* 属性标题 */}
      <div className="h-11 bg-violet-500 flex items-center justify-center border-b border-violet-600">
        <span className="text-white font-medium">属性</span>
      </div>

      {/* 属性内容 */}
      <div className="flex-1 overflow-y-auto">
        {/* 基础属性 */}
        <div className="border-b border-[#2a2a2a]">
          <button
            onClick={() => toggleSection('basic')}
            className="w-full flex items-center gap-2 px-3 py-2 bg-[#1a1a1a] hover:bg-[#252525]"
          >
            {expandedSections.basic ? (
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            )}
            <span className="text-gray-300 text-sm font-medium">基础属性</span>
          </button>
          {expandedSections.basic && (
            <div className="p-3 space-y-3">
              <div>
                <label className="block text-gray-400 text-xs mb-1.5">控件类型</label>
                <input
                  type="text"
                  defaultValue=""
                  className="w-full bg-[#0f0f0f] text-gray-300 text-sm px-2 py-1.5 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs mb-1.5">名称</label>
                <input
                  type="text"
                  defaultValue=""
                  className="w-full bg-[#0f0f0f] text-gray-300 text-sm px-2 py-1.5 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* 位置属性 */}
        <div className="border-b border-[#2a2a2a]">
          <button
            onClick={() => toggleSection('position')}
            className="w-full flex items-center gap-2 px-3 py-2 bg-[#1a1a1a] hover:bg-[#252525]"
          >
            {expandedSections.position ? (
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            )}
            <span className="text-gray-300 text-sm font-medium">位置属性</span>
          </button>
          {expandedSections.position && (
            <div className="p-3 space-y-3">
              {/* 相对位置 */}
              <div>
                <label className="block text-gray-400 text-xs mb-1.5">相对位置</label>
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="flex items-center gap-1">
                    <span className="text-gray-500 text-xs">X</span>
                    <input
                      type="text"
                      className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <label className="block text-gray-500 text-xs mb-1\">Y</label>
                    <input
                      type="text"
                      className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <label className="block text-gray-500 text-xs mb-1\">Z</label>
                    <input
                      type="text"
                      className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                    />
                  </div>
                </div>
              </div>

              {/* 大小 */}
              <div>
                <label className="block text-gray-400 text-xs mb-1.5">大小</label>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="flex items-center gap-1">
                    <span className="text-gray-500 text-xs">宽</span>
                    <input
                      type="text"
                      className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-gray-500 text-xs">高</span>
                    <input
                      type="text"
                      className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                    />
                  </div>
                </div>
              </div>

              {/* 旋转 - 子项 */}
              <div className="border-t border-[#2a2a2a] pt-3">
                <button
                  onClick={() => toggleSection('rotation')}
                  className="w-full flex items-center gap-2 py-1.5 hover:bg-[#0f0f0f] -mx-3 px-3 rounded"
                >
                  {expandedSections.rotation ? (
                    <ChevronDown className="w-3 h-3 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-3 h-3 text-gray-400" />
                  )}
                  <span className="text-gray-300 text-xs">旋转</span>
                </button>
                {expandedSections.rotation && (
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500 text-xs">X</span>
                      <input
                        type="text"
                        className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <label className="block text-gray-500 text-xs mb-1\">Y</label>
                      <input
                        type="text"
                        className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <label className="block text-gray-500 text-xs mb-1\">Z</label>
                      <input
                        type="text"
                        className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 缩放 - 子项 */}
              <div className="border-t border-[#2a2a2a] pt-3">
                <button
                  onClick={() => toggleSection('scale')}
                  className="w-full flex items-center gap-2 py-1.5 hover:bg-[#0f0f0f] -mx-3 px-3 rounded"
                >
                  {expandedSections.scale ? (
                    <ChevronDown className="w-3 h-3 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-3 h-3 text-gray-400" />
                  )}
                  <span className="text-gray-300 text-xs">缩放</span>
                </button>
                {expandedSections.scale && (
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500 text-xs">X</span>
                      <input
                        type="text"
                        className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <label className="block text-gray-500 text-xs mb-1\">Y</label>
                      <input
                        type="text"
                        className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <label className="block text-gray-500 text-xs mb-1\">Z</label>
                      <input
                        type="text"
                        className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-1.5 py-1 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 图片属性 */}
        <div className="border-b border-[#2a2a2a]">
          <button
            onClick={() => toggleSection('image')}
            className="w-full flex items-center gap-2 px-3 py-2 bg-[#1a1a1a] hover:bg-[#252525]"
          >
            {expandedSections.image ? (
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            )}
            <span className="text-gray-300 text-sm font-medium">图片属性</span>
          </button>
          {expandedSections.image && (
            <div className="p-3 space-y-3">
              {/* 图片 */}
              <div>
                <label className="block text-gray-400 text-xs mb-1.5">图片</label>
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    placeholder="自由提前刷新图 png"
                    className="flex-1 bg-[#0f0f0f] text-gray-300 text-xs px-2 py-1.5 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                  />
                  <button className="px-2 py-1.5 bg-[#1a1a1a] hover:bg-[#252525] border border-[#2a2a2a] rounded">
                    <span className="text-gray-400 text-xs">...</span>
                  </button>
                </div>
              </div>

              {/* 图片颜色 */}
              <div>
                <label className="block text-gray-400 text-xs mb-1.5">图片颜色</label>
                <div className="relative">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowColorPicker(!showColorPicker)}
                      className="w-6 h-6 rounded border border-[#2a2a2a] flex-shrink-0"
                      style={{ backgroundColor: imageColor }}
                    ></button>
                    <input
                      type="text"
                      value={imageColor}
                      onChange={(e) => setImageColor(e.target.value)}
                      className="flex-1 bg-[#0f0f0f] text-gray-300 text-xs px-2 py-1.5 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                    />
                  </div>
                  
                  {showColorPicker && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setShowColorPicker(false)}
                      />
                      <div className="absolute top-8 left-0 z-20">
                        <ColorPicker
                          color={imageColor}
                          onChange={setImageColor}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* 可透明 */}
              <div className="flex items-center justify-between">
                <label className="text-gray-400 text-xs">可透明</label>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded bg-violet-500 border-violet-500"
                />
              </div>

              {/* 图片样式 */}
              <div>
                <label className="block text-gray-400 text-xs mb-1.5">图片样式</label>
                <select className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-2 py-1.5 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500">
                  <option>fill</option>
                  <option>fit</option>
                  <option>stretch</option>
                </select>
              </div>

              {/* 九宫格编辑 */}
              <div className="flex items-center justify-between">
                <label className="text-gray-400 text-xs">九宫格编辑</label>
                <button className="p-1 hover:bg-[#252525] rounded">
                  <Edit className="w-3.5 h-3.5 text-gray-500" />
                </button>
              </div>

              {/* 预览中心 */}
              <div className="flex items-center justify-between">
                <label className="text-gray-400 text-xs">预览中心</label>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded bg-violet-500 border-violet-500"
                />
              </div>

              {/* 监听图像事件层级 */}
              <div>
                <label className="block text-gray-400 text-xs mb-1.5">监听图像事件层级</label>
                <input
                  type="text"
                  defaultValue="0"
                  className="w-full bg-[#0f0f0f] text-gray-300 text-xs px-2 py-1.5 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}