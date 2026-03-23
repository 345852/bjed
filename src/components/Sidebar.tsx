import { Search, ChevronRight, ChevronDown, Folder, FolderOpen, Lock, Unlock, Eye, EyeOff, Plus, FolderPlus } from 'lucide-react';
import { useState } from 'react';

interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

const treeData: TreeNode[] = [
  { id: 'display', label: '开屏展示' },
  { id: 'scene', label: '开屏场景' },
  { id: 'mode', label: '选择模式' },
  { id: 'build', label: '游戏建造' },
  {
    id: 'main',
    label: '主界面',
    children: [
      { id: 'map', label: '地图' },
      {
        id: 'map-items',
        label: '游戏物品',
        children: [
          { id: 'map-bg', label: '游戏背景片' },
        ],
      },
      {
        id: 'settings',
        label: '设置',
        children: [
          {
            id: 'settings-items',
            label: '游戏布局',
            children: [
              { id: 'settings-bg', label: '游戏背景片' },
            ],
          },
        ],
      },
      {
        id: 'effects',
        label: '效果区',
        children: [
          {
            id: 'effects-items',
            label: '游戏布局',
            children: [
              { id: 'effects-bg', label: '游戏背景片' },
            ],
          },
        ],
      },
      { id: 'shop', label: '商店' },
      { id: 'backpack', label: '背包' },
      { id: 'technology', label: '科技厅' },
    ],
  },
];

// 递归获取所有子节点的 ID
function getAllChildIds(node: TreeNode): string[] {
  let ids: string[] = [];
  if (node.children) {
    for (const child of node.children) {
      ids.push(child.id);
      ids = ids.concat(getAllChildIds(child));
    }
  }
  return ids;
}

function TreeItem({ 
  node, 
  level = 0, 
  selectedId, 
  onSelect,
  lockStates,
  visibilityStates,
  onToggleLock,
  onToggleVisibility
}: { 
  node: TreeNode; 
  level?: number;
  selectedId: string;
  onSelect: (id: string) => void;
  lockStates: Record<string, boolean>;
  visibilityStates: Record<string, boolean>;
  onToggleLock: (nodeId: string, node: TreeNode) => void;
  onToggleVisibility: (nodeId: string, node: TreeNode) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(node.id === 'main');
  const [isHovered, setIsHovered] = useState(false);
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = selectedId === node.id;
  const isLocked = lockStates[node.id] || false;
  const isVisible = visibilityStates[node.id] !== false; // 默认可见

  return (
    <div>
      <div
        className="relative group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <button
          onClick={() => {
            if (hasChildren) {
              setIsExpanded(!isExpanded);
            }
            onSelect(node.id);
          }}
          className={`w-full flex items-center gap-1.5 px-2 py-1.5 text-sm transition-colors ${
            isSelected
              ? 'bg-violet-500/20 text-violet-400'
              : 'text-gray-400 hover:bg-[#2a2a2a] hover:text-gray-300'
          }`}
          style={{ paddingLeft: `${8 + level * 16}px` }}
        >
          {hasChildren ? (
            isExpanded ? (
              <>
                <ChevronDown className="w-3 h-3 flex-shrink-0" />
                <FolderOpen className="w-3.5 h-3.5 flex-shrink-0" />
              </>
            ) : (
              <>
                <ChevronRight className="w-3 h-3 flex-shrink-0" />
                <Folder className="w-3.5 h-3.5 flex-shrink-0" />
              </>
            )
          ) : (
            <span className="w-3 flex-shrink-0"></span>
          )}
          <span className="truncate flex-1 text-left">{node.label}</span>
        </button>
        
        {/* 锁定和可见性按钮 - 悬停时显示 */}
        {isHovered && (
          <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleLock(node.id, node);
              }}
              className="p-1 hover:bg-[#3a3a3a] rounded transition-colors"
              title={isLocked ? '已锁定' : '未锁定'}
            >
              {isLocked ? (
                <Lock className="w-3 h-3 text-gray-400" />
              ) : (
                <Unlock className="w-3 h-3 text-gray-500" />
              )}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleVisibility(node.id, node);
              }}
              className="p-1 hover:bg-[#3a3a3a] rounded transition-colors"
              title={isVisible ? '可见' : '隐藏'}
            >
              {isVisible ? (
                <Eye className="w-3 h-3 text-gray-500" />
              ) : (
                <EyeOff className="w-3 h-3 text-gray-400" />
              )}
            </button>
          </div>
        )}
      </div>
      {hasChildren && isExpanded && (
        <div>
          {node.children!.map((child) => (
            <TreeItem
              key={child.id}
              node={child}
              level={level + 1}
              selectedId={selectedId}
              onSelect={onSelect}
              lockStates={lockStates}
              visibilityStates={visibilityStates}
              onToggleLock={onToggleLock}
              onToggleVisibility={onToggleVisibility}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar({
  selectedId,
  setSelectedId,
  lockStates,
  setLockStates,
  visibilityStates,
  setVisibilityStates,
}: {
  selectedId: string;
  setSelectedId: (id: string) => void;
  lockStates: Record<string, boolean>;
  setLockStates: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  visibilityStates: Record<string, boolean>;
  setVisibilityStates: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}) {
  const [searchQuery, setSearchQuery] = useState('');

  // 处理锁定状态切换
  const handleToggleLock = (nodeId: string, node: TreeNode) => {
    const newLockState = !lockStates[nodeId];
    
    // 如果节点有子节点，同步更新所有子节点
    if (node.children && node.children.length > 0) {
      const childIds = getAllChildIds(node);
      const updates: Record<string, boolean> = { [nodeId]: newLockState };
      
      childIds.forEach(childId => {
        updates[childId] = newLockState;
      });
      
      setLockStates(prevStates => ({
        ...prevStates,
        ...updates,
      }));
    } else {
      // 子节点只更新自己
      setLockStates(prevStates => ({
        ...prevStates,
        [nodeId]: newLockState,
      }));
    }
  };

  // 处理可见性状态切换
  const handleToggleVisibility = (nodeId: string, node: TreeNode) => {
    const currentVisibility = visibilityStates[nodeId] !== false; // 默认可见
    const newVisibility = !currentVisibility;
    
    // 如果节点有子节点，同步更新所有子节点
    if (node.children && node.children.length > 0) {
      const childIds = getAllChildIds(node);
      const updates: Record<string, boolean> = { [nodeId]: newVisibility };
      
      childIds.forEach(childId => {
        updates[childId] = newVisibility;
      });
      
      setVisibilityStates(prevStates => ({
        ...prevStates,
        ...updates,
      }));
    } else {
      // 子节点只更新自己
      setVisibilityStates(prevStates => ({
        ...prevStates,
        [nodeId]: newVisibility,
      }));
    }
  };

  return (
    <div className="w-64 bg-black border-r border-[#2a2a2a] flex flex-col overflow-hidden">
      {/* 场景导航标题 */}
      <div className="h-11 bg-[#1a1a1a] flex items-center justify-center border-b border-[#2a2a2a]">
        <span className="text-white font-medium">场景导航</span>
      </div>
      
      {/* 搜索框 */}
      <div className="p-3 border-b border-[#2a2a2a]">
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
          <input
            type="text"
            placeholder="搜索场景素材"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0f0f0f] text-gray-300 text-sm pl-8 pr-3 py-1.5 rounded border border-[#2a2a2a] focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>
      
      {/* 树形菜单列表 */}
      <div className="flex-1 overflow-y-auto">
        {treeData.map((node) => (
          <TreeItem
            key={node.id}
            node={node}
            selectedId={selectedId}
            onSelect={setSelectedId}
            lockStates={lockStates}
            visibilityStates={visibilityStates}
            onToggleLock={handleToggleLock}
            onToggleVisibility={handleToggleVisibility}
          />
        ))}
      </div>
    </div>
  );
}