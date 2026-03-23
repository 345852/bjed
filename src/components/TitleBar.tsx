import { Save, Undo, Redo, Minimize2, Maximize2, X, RotateCcw, Download } from 'lucide-react';
import { useState } from 'react';
import { SaveDialog } from './SaveDialog';

export interface TitleBarProps {
  onReset: () => void;
}

export function TitleBar({ onReset }: TitleBarProps) {
  const [showSaveDialog, setShowSaveDialog] = useState(false);

  const handleSave = () => {
    // 这里可以添加实际的保存逻辑
    console.log('保存成功');
  };

  return (
    <>
      <div className="h-11 bg-[#1a1a1a] border-b border-[#2a2a2a] flex items-center justify-between px-3 select-none">
        {/* 左侧 - Logo和工具按钮 */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-2 py-1 bg-violet-500 rounded">
            <div className="w-4 h-4 bg-white rounded-sm flex items-center justify-center">
              <span className="text-violet-500 font-bold text-xs">U</span>
            </div>
            <span className="text-white text-sm">UI编辑器</span>
          </div>
          
          <button 
            onClick={() => setShowSaveDialog(true)}
            className="p-1.5 hover:bg-[#2a2a2a] rounded"
            title="保存"
          >
            <Save className="w-4 h-4 text-gray-400" />
          </button>
          
          <button className="p-1.5 hover:bg-[#2a2a2a] rounded">
            <Undo className="w-4 h-4 text-gray-400" />
          </button>
          
          <button className="p-1.5 hover:bg-[#2a2a2a] rounded">
            <Redo className="w-4 h-4 text-gray-400" />
          </button>
          
          <button 
            onClick={onReset}
            className="px-2.5 py-1.5 bg-[#2a2a2a] hover:bg-[#3a3a3a] border border-[#3a3a3a] rounded flex items-center gap-1.5 ml-1"
            title="重置"
          >
            <RotateCcw className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-gray-300 text-xs">重置</span>
          </button>
        </div>
        
        {/* 右侧 - 导出按钮和窗口控制按钮 */}
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 bg-violet-500 text-white text-sm rounded hover:bg-violet-600 flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" />
            <span>导出</span>
          </button>
          
          <div className="flex items-center gap-1">
            <button className="p-1.5 hover:bg-[#2a2a2a] rounded">
              <Minimize2 className="w-4 h-4 text-gray-400" />
            </button>
            <button className="p-1.5 hover:bg-[#2a2a2a] rounded">
              <Maximize2 className="w-4 h-4 text-gray-400" />
            </button>
            <button className="p-1.5 hover:bg-red-600 rounded">
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* 保存对话框 */}
      <SaveDialog 
        isOpen={showSaveDialog}
        onClose={() => setShowSaveDialog(false)}
        onSave={handleSave}
      />
    </>
  );
}