import { AlertCircle, Save, X } from 'lucide-react';

interface SaveDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
}

export function SaveDialog({ isOpen, onClose, onSave }: SaveDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 背景遮罩 */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* 对话框 */}
      <div className="relative bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg shadow-2xl w-[400px]">
        {/* 内容区域 */}
        <div className="p-6">
          {/* 图标和标题 */}
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-10 h-10 bg-violet-500/10 rounded-full flex items-center justify-center border border-violet-500/30">
              <AlertCircle className="w-5 h-5 text-violet-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-100 font-medium mb-2">
                未保存的更改
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                你有未保存的游戏，是否保存？
              </p>
            </div>
          </div>
          
          {/* 按钮组 */}
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#333333] text-gray-300 text-sm rounded transition-colors border border-[#3a3a3a]"
            >
              关闭
            </button>
            <button
              onClick={() => {
                onSave();
                onClose();
              }}
              className="px-4 py-2 bg-violet-500 hover:bg-violet-600 text-white text-sm rounded transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>保存</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}