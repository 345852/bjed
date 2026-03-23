import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Play, Minus, Square, X, Save, Undo, Redo, 
  Search, Plus, Type, Image as ImageIcon, List, 
  Layout, CheckSquare, RotateCcw, ChevronDown, 
  ChevronRight, Maximize2, Bold, Italic, Underline,
  AlignLeft, AlignCenter, AlignRight, FileText,
  AlignVerticalJustifyStart, AlignVerticalJustifyEnd,
  AlignStartVertical, AlignCenterVertical, AlignEndVertical,
  Paintbrush, Trash2,
  Eye, EyeOff, Lock, Unlock, Zap
} from 'lucide-react';

import { EventPanel } from './components/EventPanel';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import figmaImage1 from "figma:asset/4d9b8af9dce9ca107dbe84861cf07bbca0f55d44.png";

// --- Components ---
const IconMap: Record<string, any> = {
  Type,
  ImageIcon,
  List,
  Layout,
  Square
};

const TreeItem = ({ 
  node, 
  selectedNodeId, 
  onSelect, 
  onContextMenu, 
  onToggleExpand,
  onRenameSubmit,
  editingNodeId,
  dragOverId,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  onToggleVisibility,
  onToggleLock,
  isMapLoaded
}: any) => {
  const isEditing = editingNodeId === node.id;
  const isSelected = selectedNodeId === node.id;
  const isDragOver = dragOverId === node.id;
  const [editValue, setEditValue] = useState(node.title);

  useEffect(() => {
    if (isEditing) setEditValue(node.title);
  }, [isEditing, node.title]);

  const IconComponent = node.icon ? IconMap[node.icon] : null;

  const hasChildren = node.children && node.children.length > 0;
  const showExpandIcon = hasChildren;
  
  const isEnabled = node.enabled !== false;
  const isVisible = node.visible !== false;
  const isLocked = node.locked === true;

  return (
    <div className="text-sm select-none">
      <div 
        draggable
        onDragStart={(e) => onDragStart(e, node.id)}
        onDragOver={(e) => onDragOver(e, node.id)}
        onDragLeave={(e) => onDragLeave(e, node.id)}
        onDrop={(e) => onDrop(e, node.id)}
        onDragEnd={onDragEnd}
        className={`flex items-center py-1.5 px-2 cursor-pointer group ${isSelected ? 'bg-[#38bdf8] text-black' : 'hover:bg-white/5 text-neutral-300'} ${isDragOver ? 'ring-2 ring-[#38bdf8] ring-inset' : ''} ${(!isEnabled && !isSelected) ? 'opacity-50' : ''}`}
        onClick={() => onSelect(node.id)}
        onContextMenu={(e) => {
          onContextMenu(e, node);
        }}
      >
        <div 
          className="w-4 flex justify-center mr-1"
          onClick={(e) => {
            if (showExpandIcon) {
              e.stopPropagation();
              onToggleExpand(node.id);
            }
          }}
        >
          {showExpandIcon ? (
            node.expanded ? <ChevronDown size={14} className={isSelected ? "text-black" : "text-neutral-500"} /> : <ChevronRight size={14} className={isSelected ? "text-black" : "text-neutral-500"} />
          ) : null}
        </div>
        {IconComponent && <IconComponent size={14} className={`mr-2 flex-shrink-0 ${isSelected ? "text-black" : "text-neutral-400"}`} />}
        {isEditing ? (
          <input 
            autoFocus
            type="text"
            className="bg-[#141414] text-white text-xs px-1 border border-[#38bdf8] outline-none w-full max-w-[120px]"
            value={editValue}
            onChange={e => setEditValue(e.target.value)}
            onBlur={() => onRenameSubmit(node.id, editValue)}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                e.stopPropagation();
                onRenameSubmit(node.id, editValue);
              }
              if (e.key === 'Escape') {
                e.stopPropagation();
                onRenameSubmit(node.id, node.title);
              }
            }}
            onClick={e => e.stopPropagation()}
            onContextMenu={e => e.stopPropagation()}
            onDragStart={e => {
              e.stopPropagation();
              e.preventDefault();
            }}
            draggable={false}
          />
        ) : (
          <span className="text-xs font-medium truncate flex-1">{node.title}</span>
        )}
        
        {/* Visibility and Lock Icons */}
        {isMapLoaded && (
          <div className="flex items-center gap-1.5 ml-2">
            <div 
              onClick={(e) => { e.stopPropagation(); onToggleVisibility(node.id); }}
              className={`p-0.5 rounded hover:bg-black/20 ${isSelected ? 'text-black' : 'text-neutral-400 hover:text-white'} ${!isVisible ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`}
            >
              {isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
            </div>
            <div 
              onClick={(e) => { e.stopPropagation(); onToggleLock(node.id); }}
              className={`p-0.5 rounded hover:bg-black/20 ${isSelected ? 'text-black' : 'text-neutral-400 hover:text-white'} ${isLocked ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`}
            >
              {isLocked ? <Lock size={14} /> : <Unlock size={14} />}
            </div>
          </div>
        )}
      </div>
      {node.expanded && node.children && (
        <div className="pl-6">
          {node.children.map((child: any) => (
            <TreeItem 
              key={child.id}
              node={child}
              selectedNodeId={selectedNodeId}
              onSelect={onSelect}
              onContextMenu={onContextMenu}
              onToggleExpand={onToggleExpand}
              onRenameSubmit={onRenameSubmit}
              editingNodeId={editingNodeId}
              dragOverId={dragOverId}
              onDragStart={onDragStart}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onDragEnd={onDragEnd}
              onToggleVisibility={onToggleVisibility}
              onToggleLock={onToggleLock}
              isMapLoaded={isMapLoaded}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const PropertySection = ({ title, hasCheckbox = true, checked = true, onCheckedChange, children, defaultExpanded = true, showWarning = false, warningText = "", onDelete }: { title: string, hasCheckbox?: boolean, checked?: boolean, onCheckedChange?: (c: boolean) => void, children: React.ReactNode, defaultExpanded?: boolean, showWarning?: boolean, warningText?: string, onDelete?: () => void }) => {
  const [internalChecked, setInternalChecked] = useState(checked);
  const isChecked = onCheckedChange !== undefined ? checked : internalChecked;
  const [showTooltip, setShowTooltip] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const handleCheck = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !isChecked;
    if (onCheckedChange) onCheckedChange(next);
    else setInternalChecked(next);
  };
  
  const [expanded, setExpanded] = useState(defaultExpanded);
  return (
    <div className="flex flex-col">
      <div 
        className="flex items-center px-4 py-2 bg-[#000000] border-t border-[#2a2a2a] mt-2 first:mt-0 sticky top-0 z-10 select-none"
        onMouseEnter={() => setIsHovered(true)} 
        onMouseLeave={() => setIsHovered(false)}
      >
        {hasCheckbox && (
          <div 
            onClick={handleCheck}
            className={`w-3 h-3 bg-white border border-neutral-300 mr-2 rounded-full flex items-center justify-center cursor-pointer shrink-0`}
          >
            {isChecked && <div className="w-1.5 h-1.5 bg-violet-600 rounded-full"></div>}
          </div>
        )}
        <span className="text-xs font-bold text-neutral-200">{title}</span>
        
        {showWarning && (
          <div 
            className="ml-2 relative flex items-center justify-center"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <div className="w-3.5 h-3.5 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold">!</div>
            {showTooltip && (
              <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-[#333] text-white text-[10px] py-1 px-2 rounded whitespace-nowrap z-50">
                {warningText}
              </div>
            )}
          </div>
        )}

        <div className="ml-auto flex items-center gap-2">
          {onDelete && (
            <Trash2 
              size={14} 
              className="text-neutral-500 hover:text-red-500 transition-colors cursor-pointer" 
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }} 
            />
          )}
          <div 
            className="text-neutral-500 hover:text-white transition-colors cursor-pointer p-1 -mr-1"
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
          >
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </div>
        </div>
      </div>
      {expanded && (
        <div className="px-4 py-3 bg-[#0a0a0c]">
          {children}
        </div>
      )}
    </div>
  );
};

const FormRow = ({ label, children, vertical = false }: { label: string, children: React.ReactNode, vertical?: boolean }) => (
  <div className={`flex ${vertical ? 'flex-col items-start gap-1.5' : 'items-center'} mb-3`}>
    <span className="text-xs text-neutral-300 font-medium w-20 flex-shrink-0">{label}</span>
    <div className="flex-1 w-full flex items-center gap-2">
      {children}
    </div>
  </div>
);

const WhiteInput = ({ value, defaultValue, className = "", onChange, onBlur, onKeyDown, disabled, readOnly }: { value?: string | number, defaultValue?: string | number, className?: string, onChange?: any, onBlur?: any, onKeyDown?: any, disabled?: boolean, readOnly?: boolean }) => (
  <input 
    type="text" 
    value={value}
    defaultValue={defaultValue} 
    onChange={onChange}
    onBlur={onBlur}
    onKeyDown={onKeyDown}
    disabled={disabled}
    readOnly={readOnly}
    className={`bg-white border border-transparent rounded-sm px-2 py-0.5 text-xs text-black w-full focus:outline-none focus:ring-1 focus:ring-violet-500 transition-colors ${disabled || readOnly ? 'opacity-60 cursor-not-allowed' : ''} ${className}`} 
  />
);

const WhiteSelect = ({ value, defaultValue, options, className = "", onChange }: { value?: string, defaultValue?: string, options: string[], className?: string, onChange?: (val: string) => void }) => (
  <select 
    value={value}
    defaultValue={defaultValue} 
    onChange={e => onChange?.(e.target.value)}
    className={`bg-white border border-transparent rounded-sm px-2 py-0.5 text-xs text-black w-full focus:outline-none focus:ring-1 focus:ring-violet-500 transition-colors ${className}`}
  >
    {options.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
  </select>
);

const SmallCheckbox = ({ defaultChecked = false, checked, onChange }: { defaultChecked?: boolean, checked?: boolean, onChange?: (checked: boolean) => void }) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  
  const isChecked = checked !== undefined ? checked : internalChecked;
  
  const handleClick = () => {
    const newVal = !isChecked;
    if (checked === undefined) {
      setInternalChecked(newVal);
    }
    if (onChange) {
      onChange(newVal);
    }
  };

  return (
    <div 
      onClick={handleClick}
      className="w-3.5 h-3.5 bg-[#2a2a2a] border border-[#444] rounded-sm cursor-pointer flex items-center justify-center transition-colors hover:border-violet-500 shrink-0"
    >
      {isChecked && <div className="w-2 h-2 bg-violet-500 rounded-sm"></div>}
    </div>
  );
};

const ColorPickerField = ({ color, onChange }: { color: string, onChange?: (c: string) => void }) => {
  const [showPicker, setShowPicker] = useState(false);
  const [currentColor, setCurrentColor] = useState(color);
  
  const handleColorChange = (c: string) => {
    setCurrentColor(c);
    setShowPicker(false);
    if(onChange) onChange(c);
  };
  
  return (
    <div className="relative w-full">
      <div 
        className="w-16 h-5 border border-neutral-500 rounded-sm cursor-pointer shadow-inner bg-white" 
        style={{ backgroundColor: currentColor }}
        onClick={() => setShowPicker(!showPicker)}
      />
      {showPicker && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowPicker(false)}></div>
          <div className="absolute top-full left-0 mt-1.5 w-48 bg-[#141414] border border-[#333] rounded shadow-xl p-2.5 z-50 animate-in fade-in zoom-in-95 duration-200">
            <div className="text-xs text-neutral-400 mb-2">选择颜色</div>
            <div className="grid grid-cols-6 gap-1.5">
              {['#ffffff', '#000000', '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#64748b', '#84cc16', '#06b6d4', '#d946ef'].map(c => (
                <div 
                  key={c} 
                  className={`w-6 h-6 rounded cursor-pointer border ${c === currentColor ? 'border-white ring-1 ring-violet-500' : 'border-[#333] hover:border-neutral-400'}`} 
                  style={{backgroundColor: c}} 
                  onClick={() => handleColorChange(c)} 
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const ComponentNameInput = ({ initialName, nodeId, onSubmit }: { initialName: string, nodeId: string, onSubmit: (id: string, newName: string) => boolean }) => {
  const [val, setVal] = useState(initialName);
  
  useEffect(() => {
    setVal(initialName);
  }, [initialName]);

  const handleBlur = () => {
    if (val.trim() === initialName) {
      setVal(initialName);
      return;
    }
    const success = onSubmit(nodeId, val);
    if (!success) {
      setVal(initialName); // Revert on failure
    }
  };

  return (
    <WhiteInput 
      value={val} 
      onChange={(e: any) => setVal(e.target.value)} 
      onBlur={handleBlur}
      onKeyDown={(e: any) => {
        if (e.key === 'Enter') {
          e.currentTarget.blur();
        }
      }}
    />
  );
};

export default function App() {
  // Tree States
  const initialTreeDataEmpty = [
    { id: 'g1', title: '游戏面板组', type: 'group', expanded: true, visible: true, children: [] },
    { id: 'g2', title: '技能使用面板组', type: 'group', componentType: 'panel', expanded: true, visible: false, props: { x: 0, y: 0, w: 1920, h: 1080, originalW: 1920, originalH: 1080, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#111111' }, children: [] },
    { id: 'g3', title: '聊天面板组', type: 'group', expanded: false, visible: false, children: [] }
  ];

  const initialTreeDataLoaded = [
    {
      id: 'g1', title: '游戏面板组', type: 'group', expanded: true, visible: true,
      children: [
        { id: 'p1', title: '资源面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1000, y: 50, w: 600, h: 80, originalW: 600, originalH: 80, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: 'rgba(50,50,50,0.8)' } },
        { id: 'p2', title: '移动摇杆面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 100, y: 650, w: 200, h: 200, originalW: 200, originalH: 200, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: 'rgba(255,255,255,0.1)' } },
        { id: 'p3', title: '小地图面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 50, y: 50, w: 300, h: 300, originalW: 300, originalH: 300, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#8B7355' } },
        { id: 'p4', title: '角色面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 50, y: 380, w: 80, h: 80, originalW: 80, originalH: 80, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#444' } },
        { id: 'p5', title: '技能1面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1100, y: 800, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p6', title: '技能2面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1180, y: 800, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p7', title: '技能3面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1260, y: 800, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p8', title: '技能4面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1340, y: 800, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p9', title: '技能5面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1420, y: 800, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p10', title: '技能6面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1100, y: 880, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p11', title: '技能7面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1180, y: 880, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p12', title: '技能8面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1260, y: 880, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p13', title: '技能9面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1340, y: 880, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p14', title: '技能10面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1420, y: 880, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p15', title: '技能11面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1260, y: 720, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p16', title: '技能12面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1340, y: 720, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#1e3a8a', borderRadius: '50%' } },
        { id: 'p17', title: '攻击按钮面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1520, y: 800, w: 120, h: 120, originalW: 120, originalH: 120, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#7f1d1d', borderRadius: '50%' } },
        { id: 'p18', title: '通道门', type: 'component', componentType: 'image', icon: 'ImageIcon', locked: false, visible: true, props: { x: 50, y: 550, w: 80, h: 80, originalW: 80, originalH: 80, scaleX: 1, scaleY: 1, rotation: 0, imageUrl: '', backgroundColor: '#fff' } },
        { id: 'p19', title: '学习技能升级面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1680, y: 860, w: 80, h: 80, originalW: 80, originalH: 80, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#b45309' } }
      ]
    },
    {
      id: 'g2', title: '技能使用面板组', type: 'group', componentType: 'panel', expanded: true, visible: false,
      props: { x: 0, y: 0, w: 1920, h: 1080, originalW: 1920, originalH: 1080, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#111111' },
      children: [
        { 
          id: 'su1', title: '技能升级面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, 
          props: { x: 1367.2, y: 682.1, w: 440, h: 353, originalW: 440, originalH: 353, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: 'rgba(30, 41, 59, 0.8)' },
          children: [
            { id: 'su1_t', title: '返回文本', type: 'component', componentType: 'text', icon: 'Type', locked: false, visible: true, props: { x: 1730, y: 950, w: 60, h: 30, originalW: 60, originalH: 30, scaleX: 1, scaleY: 1, rotation: 0, text: '返回', fontColor: '#fcd34d', fontSize: 16 } },
            { id: 'su1_i1', title: '槽位1', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1400, y: 720, w: 80, h: 100, originalW: 80, originalH: 100, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#0f172a' } },
            { id: 'su1_i2', title: '槽位2', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1500, y: 720, w: 80, h: 100, originalW: 80, originalH: 100, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#0f172a' } },
            { id: 'su1_i3', title: '槽位3', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1600, y: 720, w: 80, h: 100, originalW: 80, originalH: 100, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#0f172a' } },
            { id: 'su1_i4', title: '槽位4', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1400, y: 840, w: 80, h: 100, originalW: 80, originalH: 100, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#0f172a' } },
            { id: 'su1_i5', title: '槽位5', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1500, y: 840, w: 80, h: 100, originalW: 80, originalH: 100, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#0f172a' } },
            { id: 'su1_i6', title: '槽位6', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, props: { x: 1600, y: 840, w: 80, h: 100, originalW: 80, originalH: 100, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#0f172a' } }
          ]
        },
        { 
          id: 'su2', title: '物品内容0面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, 
          props: { x: 1720, y: 400, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#854d0e', borderRadius: '50%' },
          children: [ { id: 'su2_t', title: '属性', type: 'component', componentType: 'text', icon: 'Type', locked: false, visible: true, props: { x: 1735, y: 420, w: 40, h: 20, originalW: 40, originalH: 20, scaleX: 1, scaleY: 1, rotation: 0, text: '属性', fontColor: '#fef3c7', fontSize: 14 } } ]
        },
        { 
          id: 'su3', title: '物品内容1面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, 
          props: { x: 1720, y: 480, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#854d0e', borderRadius: '50%' },
          children: [ { id: 'su3_t', title: '技能', type: 'component', componentType: 'text', icon: 'Type', locked: false, visible: true, props: { x: 1735, y: 500, w: 40, h: 20, originalW: 40, originalH: 20, scaleX: 1, scaleY: 1, rotation: 0, text: '技能', fontColor: '#fef3c7', fontSize: 14 } } ]
        },
        { 
          id: 'su4', title: '关闭技能升级按钮', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, 
          props: { x: 1720, y: 560, w: 60, h: 60, originalW: 60, originalH: 60, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#854d0e', borderRadius: '50%' },
          children: [ { id: 'su4_t', title: '背包', type: 'component', componentType: 'text', icon: 'Type', locked: false, visible: true, props: { x: 1735, y: 580, w: 40, h: 20, originalW: 40, originalH: 20, scaleX: 1, scaleY: 1, rotation: 0, text: '背包', fontColor: '#fef3c7', fontSize: 14 } } ]
        },
        { 
          id: 'su5', title: '使用技能取消左按钮', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, 
          props: { x: 1200, y: 350, w: 80, h: 80, originalW: 80, originalH: 80, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#9a3412', borderRadius: '50%' },
          children: [ { id: 'su5_t', title: '取消', type: 'component', componentType: 'text', icon: 'Type', locked: false, visible: true, props: { x: 1225, y: 380, w: 40, h: 20, originalW: 40, originalH: 20, scaleX: 1, scaleY: 1, rotation: 0, text: '取消', fontColor: '#fff', fontSize: 16 } } ]
        },
        { 
          id: 'su6', title: '使用技能取消右按钮', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, 
          props: { x: 1300, y: 350, w: 80, h: 80, originalW: 80, originalH: 80, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#166534', borderRadius: '50%' },
          children: [ { id: 'su6_t', title: '给予', type: 'component', componentType: 'text', icon: 'Type', locked: false, visible: true, props: { x: 1325, y: 380, w: 40, h: 20, originalW: 40, originalH: 20, scaleX: 1, scaleY: 1, rotation: 0, text: '给予', fontColor: '#fff', fontSize: 16 } } ]
        },
        { 
          id: 'su7', title: '自动施法面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, 
          props: { x: 1100, y: 350, w: 80, h: 80, originalW: 80, originalH: 80, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#0d9488', borderRadius: '50%' },
          children: [ { id: 'su7_t', title: '自动施法', type: 'component', componentType: 'text', icon: 'Type', locked: false, visible: true, props: { x: 1110, y: 380, w: 70, h: 20, originalW: 70, originalH: 20, scaleX: 1, scaleY: 1, rotation: 0, text: '自动施法', fontColor: '#fff', fontSize: 14 } } ]
        },
        { 
          id: 'su8', title: '取消自动施法面板', type: 'component', componentType: 'panel', icon: 'Layout', locked: false, visible: true, 
          props: { x: 1000, y: 350, w: 80, h: 80, originalW: 80, originalH: 80, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#701a75', borderRadius: '50%' },
          children: [ { id: 'su8_t', title: '取消自动施法', type: 'component', componentType: 'text', icon: 'Type', locked: false, visible: true, props: { x: 1010, y: 370, w: 60, h: 40, originalW: 60, originalH: 40, scaleX: 1, scaleY: 1, rotation: 0, text: '取消\n施法', fontColor: '#fff', fontSize: 14 } } ]
        }
      ]
    },
    {
      id: 'g3', title: '聊天面板组', type: 'group', expanded: false, visible: true,
      children: []
    }
  ];

  type HistoryState = {
    treeData: any[];
    hGuides: number[];
    vGuides: number[];
  };

  const [treeData, setTreeData] = useState<any[]>(initialTreeDataEmpty);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [currentMapPath, setCurrentMapPath] = useState<string | null>(null);
  const [hGuides, setHGuides] = useState<number[]>([]);
  const [vGuides, setVGuides] = useState<number[]>([]);
  
  const [historyObj, setHistoryObj] = useState({
    history: [{
      treeData: initialTreeDataEmpty,
      hGuides: [],
      vGuides: []
    } as HistoryState],
    index: 0
  });

  const pushToHistory = useCallback((newStateInput: Partial<HistoryState> | ((curr: HistoryState) => Partial<HistoryState>)) => {
    setHistoryObj(prev => {
      const current = prev.history[prev.index];
      const newState = typeof newStateInput === 'function' ? newStateInput(current) : newStateInput;
      const nextState = {
        treeData: newState.treeData ?? current.treeData,
        hGuides: newState.hGuides ?? current.hGuides,
        vGuides: newState.vGuides ?? current.vGuides
      };

      if (
        nextState.treeData === current.treeData && 
        nextState.hGuides === current.hGuides &&
        nextState.vGuides === current.vGuides
      ) {
        return prev;
      }

      const newHistory = prev.history.slice(0, prev.index + 1);
      newHistory.push(nextState);
      return { history: newHistory, index: newHistory.length - 1 };
    });
  }, []);

  const updateTreeData = (newDataOrUpdater: any[] | ((prev: any[]) => any[])) => {
    setTreeData(prev => {
      const newData = typeof newDataOrUpdater === 'function' ? newDataOrUpdater(prev) : newDataOrUpdater;
      setTimeout(() => pushToHistory({ treeData: newData }), 0);
      return newData;
    });
  };

  const handleUndo = useCallback(() => {
    setHistoryObj(prev => {
      if (prev.index > 0) {
        const nextIndex = prev.index - 1;
        const stateToRestore = prev.history[nextIndex];
        setTreeData(stateToRestore.treeData);
        setHGuides(stateToRestore.hGuides);
        setVGuides(stateToRestore.vGuides);
        return { ...prev, index: nextIndex };
      }
      return prev;
    });
  }, []);

  const handleRedo = useCallback(() => {
    setHistoryObj(prev => {
      if (prev.index < prev.history.length - 1) {
        const nextIndex = prev.index + 1;
        const stateToRestore = prev.history[nextIndex];
        setTreeData(stateToRestore.treeData);
        setHGuides(stateToRestore.hGuides);
        setVGuides(stateToRestore.vGuides);
        return { ...prev, index: nextIndex };
      }
      return prev;
    });
  }, []);

  const [activeTab, setActiveTab] = useState<'properties' | 'events'>('properties');
  const [activeTool, setActiveTool] = useState<string>('');
  const [gridSize, setGridSize] = useState<string>('none');
  const [zoom, setZoom] = useState<number>(0.5);
  
  // Popover States
  const [showBgSettings, setShowBgSettings] = useState(false);
  const [showPreviewWindow, setShowPreviewWindow] = useState(false);
  const [previewVisibility, setPreviewVisibility] = useState<Record<string, boolean>>({});
  const [showMapAlert, setShowMapAlert] = useState(false);

  // Guide Line States
  const [draggingGuide, setDraggingGuide] = useState<{type: 'h'|'v', pos: number, physicalPos?: number, index?: number} | null>(null);
  const [selectedGuide, setSelectedGuide] = useState<{type: 'h'|'v', index: number} | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const artboardRef = useRef<HTMLDivElement>(null);

  const ZOOM_LEVELS = [0.25, 0.33, 0.5, 0.67, 0.75, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3, 4, 5];

  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<{startX: number, startY: number, initialX: number, initialY: number, pointerId?: number} | null>(null);

  const updateNodeData = (nodeId: string, nodeData: any) => {
    updateTreeData(prev => {
      const updateRecursive = (nodes: any[]): any[] => {
        return nodes.map(n => {
          if (n.id === nodeId) {
            return { ...n, ...nodeData };
          }
          if (n.children) {
            return { ...n, children: updateRecursive(n.children) };
          }
          return n;
        });
      };
      return updateRecursive(prev);
    });
  };

  const updateNodeProps = (nodeId: string, newProps: any) => {
    updateTreeData(prev => {
      const updateRecursive = (nodes: any[]): any[] => {
        return nodes.map(n => {
          if (n.id === nodeId) {
            return { ...n, props: { ...n.props, ...newProps } };
          }
          if (n.children) {
            return { ...n, children: updateRecursive(n.children) };
          }
          return n;
        });
      };
      return updateRecursive(prev);
    });
  };

  const updateHGuides = (updater: (prev: number[]) => number[]) => {
    setHGuides(prev => {
      const newGuides = updater(prev);
      // We use a small timeout to push to history outside the React render phase
      setTimeout(() => pushToHistory({ hGuides: newGuides }), 0);
      return newGuides;
    });
  };

  const updateVGuides = (updater: (prev: number[]) => number[]) => {
    setVGuides(prev => {
      const newGuides = updater(prev);
      setTimeout(() => pushToHistory({ vGuides: newGuides }), 0);
      return newGuides;
    });
  };

  // Canvas Element State
  const [draggingElem, setDraggingElem] = useState<{id: string, startX: number, startY: number, initialX: number, initialY: number, currentX: number, currentY: number} | null>(null);

  // New States
  const [resizingElem, setResizingElem] = useState<{
    id: string,
    startX: number,
    startY: number,
    initialX: number,
    initialY: number,
    initialW: number,
    initialH: number,
    handle: string,
    currentX: number,
    currentY: number,
    currentW: number,
    currentH: number
  } | null>(null);
  
  const [rotatingElem, setRotatingElem] = useState<{
    id: string,
    startAngle: number,
    initialRotation: number,
    centerX: number,
    centerY: number,
    currentRotation: number
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const longPressTimers = useRef<Record<string, NodeJS.Timeout>>({});
  
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [editingCanvasTextId, setEditingCanvasTextId] = useState<string | null>(null);
  const [imageMenuOpenFor, setImageMenuOpenFor] = useState<string | null>(null);
  const fileInputRefComponent = useRef<HTMLInputElement>(null);
  const [copiedNode, setCopiedNode] = useState<any | null>(null);
  const [treeContextMenu, setTreeContextMenu] = useState<{x: number, y: number, node: any} | null>(null);
  
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);

  // Handle Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      
      // Undo / Redo
      if (e.ctrlKey || e.metaKey) {
        if (e.key.toLowerCase() === 'z') {
          e.preventDefault();
          if (e.shiftKey) {
            handleRedo();
          } else {
            handleUndo();
          }
          return;
        } else if (e.key.toLowerCase() === 'y') {
          e.preventDefault();
          handleRedo();
          return;
        }
      }

      if ((e.key === 'Delete' || e.key === 'Backspace')) {
        if (selectedGuide) {
          if (selectedGuide.type === 'h') {
            updateHGuides(prev => prev.filter((_, i) => i !== selectedGuide.index));
          } else {
            updateVGuides(prev => prev.filter((_, i) => i !== selectedGuide.index));
          }
          setSelectedGuide(null);
        } else if (selectedNodeId) {
          const deleteNode = (nodes: any[]): any[] => {
            return nodes.filter(n => n.id !== selectedNodeId).map(n => {
              if (n.children) return { ...n, children: deleteNode(n.children) };
              return n;
            });
          };
          updateTreeData(prev => deleteNode(prev));
          setSelectedNodeId(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedGuide, selectedNodeId, pushToHistory, handleUndo, handleRedo]);

  useEffect(() => {
    const handleGlobalClick = () => {
      if (treeContextMenu) {
        setTreeContextMenu(null);
      }
    };
    
    const handleGlobalContextMenu = (e: MouseEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      e.preventDefault();
    };

    window.addEventListener('click', handleGlobalClick);
    window.addEventListener('contextmenu', handleGlobalContextMenu);
    
    return () => {
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('contextmenu', handleGlobalContextMenu);
    };
  }, [treeContextMenu]);

  const findNodeParent = (data: any[], id: string, parent: any = null): { parent: any, index: number } | null => {
    for (let i = 0; i < data.length; i++) {
      if (data[i].id === id) return { parent, index: i };
      if (data[i].children) {
        const found = findNodeParent(data[i].children, id, data[i]);
        if (found) return found;
      }
    }
    return null;
  };

  const findNodeById = (nodes: any[], id: string): any => {
    for (let n of nodes) {
      if (n.id === id) return n;
      if (n.children) {
        const found = findNodeById(n.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
    setDraggedNodeId(id);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    if (id !== draggedNodeId && id !== dragOverId) {
      setDragOverId(id);
    }
  };

  const handleDragLeave = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (dragOverId === id) {
      setDragOverId(null);
    }
  };

  const handleDragEnd = () => {
    setDragOverId(null);
    setDraggedNodeId(null);
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverId(null);
    setDraggedNodeId(null);
    const sourceId = e.dataTransfer.getData('text/plain');
    if (!sourceId || sourceId === targetId) return;

    const sourceNode = findNodeById(treeData, sourceId);
    if (!sourceNode) return;
    
    // Prevent dropping into its own descendant
    let current = findNodeParent(treeData, targetId);
    let isDescendant = false;
    while (current && current.parent) {
      if (current.parent.id === sourceId) {
        isDescendant = true;
        break;
      }
      current = findNodeParent(treeData, current.parent.id);
    }
    if (isDescendant) return;

    const removeNode = (nodes: any[]): any[] => {
      return nodes.filter(n => n.id !== sourceId).map(n => {
        if (n.children) return { ...n, children: removeNode(n.children) };
        return n;
      });
    };
    
    let newData = removeNode(treeData);

    const addAsChild = (nodes: any[]): any[] => {
      return nodes.map(n => {
        if (n.id === targetId) {
          const children = n.children ? [...n.children, sourceNode] : [sourceNode];
          return { ...n, children, expanded: true };
        }
        if (n.children) return { ...n, children: addAsChild(n.children) };
        return n;
      });
    };
    
    newData = addAsChild(newData);
    updateTreeData(newData);
  };

  const getAllNames = (nodes: any[]): string[] => {
    let names: string[] = [];
    nodes.forEach(n => {
      names.push(n.title);
      if (n.children) names = names.concat(getAllNames(n.children));
    });
    return names;
  };

  const handleSelectNode = (id: string) => {
    if (!isMapLoaded) {
      setShowMapAlert(true);
      return;
    }
    setSelectedNodeId(id);
  };

  const handleToggleExpand = (id: string) => {
    if (!isMapLoaded) {
      setShowMapAlert(true);
      return;
    }
    const toggle = (nodes: any[]): any[] => {
      return nodes.map(n => {
        if (n.id === id) return { ...n, expanded: !n.expanded };
        if (n.children) return { ...n, children: toggle(n.children) };
        return n;
      });
    };
    updateTreeData(toggle(treeData));
  };

  const handleToggleVisibility = (id: string) => {
    updateTreeData(prev => {
      const toggleVis = (nodes: any[]): any[] => {
        return nodes.map(n => {
          if (n.id === id) return { ...n, visible: n.visible === false ? true : false };
          if (n.children) return { ...n, children: toggleVis(n.children) };
          return n;
        });
      };
      return toggleVis(prev);
    });
  };

  const handleToggleLock = (id: string) => {
    updateTreeData(prev => {
      const toggleLck = (nodes: any[]): any[] => {
        return nodes.map(n => {
          if (n.id === id) return { ...n, locked: n.locked === true ? false : true };
          if (n.children) return { ...n, children: toggleLck(n.children) };
          return n;
        });
      };
      return toggleLck(prev);
    });
  };

  const handleRenameSubmit = (id: string, newTitle: string) => {
    setEditingNodeId(null);
    const trimmed = newTitle.trim();
    if (!trimmed) {
      return false;
    }
    const nodeToRename = findNodeById(treeData, id);
    if (nodeToRename && nodeToRename.title === trimmed) {
      return true;
    }
    const allNames = getAllNames(treeData);
    if (allNames.includes(trimmed)) {
      alert("层级树上不允许有同名组件！");
      return false;
    }

    const updateNode = (nodes: any[]): any[] => {
      return nodes.map(n => {
        if (n.id === id) return { ...n, title: trimmed };
        if (n.children) return { ...n, children: updateNode(n.children) };
        return n;
      });
    };
    updateTreeData(updateNode(treeData));
    return true;
  };

  const handleDelete = (id: string) => {
    const deleteNode = (nodes: any[]): any[] => {
      return nodes.filter(n => n.id !== id).map(n => {
        if (n.children) return { ...n, children: deleteNode(n.children) };
        return n;
      });
    };
    updateTreeData(deleteNode(treeData));
    if (selectedNodeId === id) setSelectedNodeId(null);
  };

  const addNodeToTree = (targetId: string, newNode: any) => {
    const pInfo = findNodeParent(treeData, targetId);
    if (!pInfo) return;

    const targetNode = pInfo.parent === null ? treeData[pInfo.index] : pInfo.parent.children[pInfo.index];

    if (targetNode.type === 'group') {
      const update = (nodes: any[]): any[] => {
        return nodes.map(n => {
          if (n.id === targetId) return { ...n, children: [...(n.children || []), newNode], expanded: true };
          if (n.children) return { ...n, children: update(n.children) };
          return n;
        });
      };
      updateTreeData(update(treeData));
    } else {
      if (pInfo.parent === null) {
        const newNodes = [...treeData];
        newNodes.push(newNode);
        updateTreeData(newNodes);
      } else {
        const update = (nodes: any[]): any[] => {
          return nodes.map(n => {
            if (n.id === pInfo.parent.id) {
              const newChildren = [...n.children];
              newChildren.push(newNode);
              return { ...n, children: newChildren };
            }
            if (n.children) return { ...n, children: update(n.children) };
            return n;
          });
        };
        updateTreeData(update(treeData));
      }
    }
  };

  const handleCopy = (node: any) => {
    setCopiedNode(node);
  };

  const handlePaste = (targetId: string) => {
    if (!copiedNode) return;
    const allNamesSet = new Set(getAllNames(treeData));
    
    const deepCloneWithUniqueNames = (node: any): any => {
        const baseName = node.title.replace(/_\d+$/, '');
        let counter = 1;
        let newName = `${baseName}_${counter}`;
        while(allNamesSet.has(newName)) {
            counter++;
            newName = `${baseName}_${counter}`;
        }
        allNamesSet.add(newName);

        return {
            ...node,
            id: `${node.type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            title: newName,
            children: node.children ? node.children.map((c: any) => deepCloneWithUniqueNames(c)) : undefined
        };
    }
    
    const newNode = deepCloneWithUniqueNames(copiedNode);
    addNodeToTree(targetId, newNode);
  };

  const handleCreateItem = (targetId: string, itemType: 'group' | 'component' | 'panel', baseTitle: string, icon?: string) => {
    const allNamesSet = new Set(getAllNames(treeData));
    let newName = baseTitle;
    let counter = 1;
    while(allNamesSet.has(newName)) {
        newName = `${baseTitle}_${counter}`;
        counter++;
    }

    let componentType = '';
    let defaultProps: any = { x: 860, y: 440, w: 200, h: 200, originalW: 200, originalH: 200, scaleX: 1, scaleY: 1, rotation: 0 };

    if (baseTitle === '文本') {
      componentType = 'text';
      defaultProps = { x: 860, y: 515, w: 200, h: 50, originalW: 200, originalH: 50, scaleX: 1, scaleY: 1, rotation: 0, text: '新建文本' };
    } else if (baseTitle === '图片') {
      componentType = 'image';
      defaultProps = { x: 860, y: 440, w: 200, h: 200, originalW: 200, originalH: 200, scaleX: 1, scaleY: 1, rotation: 0, imageUrl: '' };
    } else if (baseTitle === '按钮') {
      componentType = 'button';
      defaultProps = { x: 900, y: 520, w: 120, h: 40, originalW: 120, originalH: 40, scaleX: 1, scaleY: 1, rotation: 0, text: '按钮' };
    } else if (itemType === 'panel') {
      componentType = 'panel';
      defaultProps = { x: 760, y: 390, w: 400, h: 300, originalW: 400, originalH: 300, scaleX: 1, scaleY: 1, rotation: 0, backgroundColor: '#333333' };
    }

    const newNode = {
      id: `c_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      title: newName,
      type: itemType === 'panel' ? 'component' : itemType,
      componentType: componentType || undefined,
      props: componentType ? defaultProps : undefined,
      icon,
      children: itemType === 'group' ? [] : undefined,
      expanded: itemType === 'group' ? true : undefined
    };
    addNodeToTree(targetId, newNode);
  };

  const handleLoadMapFile = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '*';
    input.onchange = (e: any) => {
      if (e.target.files && e.target.files.length > 0) {
        setIsMapLoaded(true);
        setCurrentMapPath(e.target.files[0].name);
        setSelectedNodeId('g1');
        setTreeData(initialTreeDataLoaded);
        setHistoryObj({
          history: [{
            treeData: initialTreeDataLoaded,
            hGuides: [],
            vGuides: []
          } as HistoryState],
          index: 0
        });
      }
    };
    input.click();
  };

  const handleAddCustomPanelGroup = () => {
    if (!isMapLoaded) {
      setShowMapAlert(true);
      return;
    }
    const allNamesSet = new Set(getAllNames(treeData));
    let newName = '用户自定义面板组';
    let counter = 1;
    while(allNamesSet.has(newName)) {
        newName = `用户自定义面板组_${counter}`;
        counter++;
    }

    const newGroup = {
      id: `g_custom_${Date.now()}`,
      title: newName,
      type: 'group',
      expanded: true,
      visible: true,
      children: []
    };
    updateTreeData(prev => [...prev, newGroup]);
  };

  const safeAddElementToCanvas = (toolId: string, dragX?: number, dragY?: number) => {
    if (!selectedNodeId) {
       alert("请先在左侧层级树中选择一个要添加到的组或组件");
       return;
    }

    updateTreeData(prevTreeData => {
        const allNamesSet = new Set(getAllNames(prevTreeData));
        
        let baseTitle = '';
        let componentType = '';
        let iconName = '';
        let defaultProps: any = { x: 100, y: 100, w: 100, h: 100 };
        let itemType = 'component';

        if (toolId === 'type') {
          baseTitle = '文本';
          componentType = 'text';
          iconName = 'Type';
          defaultProps = { x: dragX !== undefined ? dragX - 100 : 860, y: dragY !== undefined ? dragY - 25 : 515, w: 200, h: 50, text: '新建文本' };
        } else if (toolId === 'image') {
          baseTitle = '图片';
          componentType = 'image';
          iconName = 'ImageIcon';
          defaultProps = { x: dragX !== undefined ? dragX - 100 : 860, y: dragY !== undefined ? dragY - 100 : 440, w: 200, h: 200, imageUrl: '' };
        } else if (toolId === 'list') {
          baseTitle = '按钮';
          componentType = 'button';
          iconName = 'Square';
          defaultProps = { x: dragX !== undefined ? dragX - 60 : 900, y: dragY !== undefined ? dragY - 20 : 520, w: 120, h: 40, text: '按钮' };
        } else if (toolId === 'layout') {
          baseTitle = '新面板';
          componentType = 'panel';
          iconName = 'Layout';
          defaultProps = { x: dragX !== undefined ? dragX - 200 : 760, y: dragY !== undefined ? dragY - 150 : 390, w: 400, h: 300, backgroundColor: '#333333' };
        }

        let newName = baseTitle;
        let counter = 1;
        while(allNamesSet.has(newName)) {
            newName = `${baseTitle}_${counter}`;
            counter++;
        }

        const newNode = {
          id: `c_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          title: newName,
          type: itemType,
          componentType,
          icon: iconName,
          props: defaultProps
        };

        const pInfo = findNodeParent(prevTreeData, selectedNodeId);
        if (!pInfo) {
           return prevTreeData;
        }

        const targetNode = pInfo.parent === null ? prevTreeData[pInfo.index] : pInfo.parent.children[pInfo.index];

        if (targetNode.type === 'group') {
          const update = (nodes: any[]): any[] => {
            return nodes.map(n => {
              if (n.id === selectedNodeId) return { ...n, children: [...(n.children || []), newNode], expanded: true };
              if (n.children) return { ...n, children: update(n.children) };
              return n;
            });
          };
          return update(prevTreeData);
        } else {
          if (pInfo.parent === null) {
            const newNodes = [...prevTreeData];
            newNodes.push(newNode);
            return newNodes;
          } else {
            const update = (nodes: any[]): any[] => {
              return nodes.map(n => {
                if (n.id === pInfo.parent.id) {
                  const newChildren = [...n.children];
                  newChildren.push(newNode);
                  return { ...n, children: newChildren };
                }
                if (n.children) return { ...n, children: update(n.children) };
                return n;
              });
            };
            return update(prevTreeData);
          }
        }
    });
  };
  
  // Background Settings States
  const [noBgImage, setNoBgImage] = useState<boolean>(true);
  const [bgImage, setBgImage] = useState<string | null>(null);
  const [bgOpacity, setBgOpacity] = useState<number>(100);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleBgImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setBgImage(url);
      setNoBgImage(false);
    }
  };

  const getSystemNodeIds = (nodes: any[], isSystem: boolean = false): Set<string> => {
    let ids = new Set<string>();
    nodes.forEach(n => {
      const currentIsSystem = isSystem || ['g1', 'g2', 'g3'].includes(n.id);
      if (currentIsSystem) ids.add(n.id);
      if (n.children) {
        const childIds = getSystemNodeIds(n.children, currentIsSystem);
        childIds.forEach(id => ids.add(id));
      }
    });
    return ids;
  };

  const handleTreeContextMenu = (e: React.MouseEvent, node: any) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isMapLoaded) {
      setShowMapAlert(true);
      return;
    }

    const systemIds = getSystemNodeIds(treeData);
    if (systemIds.has(node.id)) {
      return;
    }

    setSelectedNodeId(node.id);
    setTreeContextMenu({
      x: e.clientX,
      y: e.clientY,
      node
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (draggingGuide && artboardRef.current) {
        const rect = artboardRef.current.getBoundingClientRect();
        const logicalPos = draggingGuide.type === 'h' ? (e.clientY - rect.top) / zoom : (e.clientX - rect.left) / zoom;
        setDraggingGuide(prev => prev ? { ...prev, pos: logicalPos, physicalPos: draggingGuide.type === 'h' ? e.clientY : e.clientX } : null);
      } else if (resizingElem) {
        const dx = (e.clientX - resizingElem.startX) / zoom;
        const dy = (e.clientY - resizingElem.startY) / zoom;
        let nx = resizingElem.initialX;
        let ny = resizingElem.initialY;
        let nw = resizingElem.initialW;
        let nh = resizingElem.initialH;
        
        if (resizingElem.handle.includes('w')) {
          const clampedDx = Math.min(resizingElem.initialW - 10, dx);
          nw = resizingElem.initialW - clampedDx;
          nx = resizingElem.initialX + clampedDx;
        }
        if (resizingElem.handle.includes('e')) {
          const clampedDx = Math.max(-(resizingElem.initialW - 10), dx);
          nw = resizingElem.initialW + clampedDx;
        }
        if (resizingElem.handle.includes('n')) {
          const clampedDy = Math.min(resizingElem.initialH - 10, dy);
          nh = resizingElem.initialH - clampedDy;
          ny = resizingElem.initialY + clampedDy;
        }
        if (resizingElem.handle.includes('s')) {
          const clampedDy = Math.max(-(resizingElem.initialH - 10), dy);
          nh = resizingElem.initialH + clampedDy;
        }
        setResizingElem(prev => prev ? { ...prev, currentX: nx, currentY: ny, currentW: nw, currentH: nh } : null);
      } else if (draggingElem) {
        // Only update local dragging state for smooth drag
        setDraggingElem(prev => prev ? {
          ...prev,
          currentX: prev.initialX + (e.clientX - prev.startX) / zoom,
          currentY: prev.initialY + (e.clientY - prev.startY) / zoom
        } : null);
      } else if (rotatingElem) {
        const angle = Math.atan2(e.clientY - rotatingElem.centerY, e.clientX - rotatingElem.centerX) * 180 / Math.PI;
        let newRotation = rotatingElem.initialRotation + (angle - rotatingElem.startAngle);
        setRotatingElem(prev => prev ? { ...prev, currentRotation: newRotation } : null);
      } else if (isPanning) {
        // Handled directly via onPointerMove in the Canvas Area div.
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (draggingGuide) {
         const dropPhysical = draggingGuide.type === 'h' ? e.clientY : e.clientX;
         const isTopLeftContainer = canvasContainerRef.current?.getBoundingClientRect();
         const rulerOffset = isTopLeftContainer ? (draggingGuide.type === 'h' ? isTopLeftContainer.top + 24 : isTopLeftContainer.left + 24) : 40;
         const shouldDelete = dropPhysical < rulerOffset;
         
         const idx = draggingGuide.index;
         if (idx !== undefined) {
             if (shouldDelete) {
                 if (draggingGuide.type === 'h') updateHGuides(prev => prev.filter((_, i) => i !== idx));
                 if (draggingGuide.type === 'v') updateVGuides(prev => prev.filter((_, i) => i !== idx));
                 setSelectedGuide(null);
             } else {
                 if (draggingGuide.type === 'h') updateHGuides(prev => { const n = [...prev]; n[idx] = draggingGuide.pos; return n; });
                 if (draggingGuide.type === 'v') updateVGuides(prev => { const n = [...prev]; n[idx] = draggingGuide.pos; return n; });
             }
         } else {
             if (!shouldDelete) {
                 if (draggingGuide.type === 'h') {
                     updateHGuides(prev => { setSelectedGuide({ type: 'h', index: prev.length }); return [...prev, draggingGuide.pos]; });
                 } else {
                     updateVGuides(prev => { setSelectedGuide({ type: 'v', index: prev.length }); return [...prev, draggingGuide.pos]; });
                 }
             }
         }
         setDraggingGuide(null);
      }
      if (resizingElem) {
        updateTreeData(prev => {
          const updateRecursive = (nodes: any[]): any[] => {
            return nodes.map(n => {
              if (n.id === resizingElem.id) {
                const originalW = n.props?.originalW || n.props?.w || 100;
                const originalH = n.props?.originalH || n.props?.h || 100;
                return { 
                  ...n, 
                  props: { 
                    ...n.props, 
                    x: resizingElem.currentX, 
                    y: resizingElem.currentY, 
                    w: resizingElem.currentW, 
                    h: resizingElem.currentH
                  } 
                };
              }
              if (n.children) {
                return { ...n, children: updateRecursive(n.children) };
              }
              return n;
            });
          };
          return updateRecursive(prev);
        });
        setResizingElem(null);
      }
      if (draggingElem) {
        const finalX = draggingElem.initialX + (e.clientX - draggingElem.startX) / zoom;
        const finalY = draggingElem.initialY + (e.clientY - draggingElem.startY) / zoom;
        updateNodeProps(draggingElem.id, { x: finalX, y: finalY });
        setDraggingElem(null);
      }
      if (rotatingElem) {
        updateNodeProps(rotatingElem.id, { rotation: rotatingElem.currentRotation });
        setRotatingElem(null);
      }
      if (isPanning) {
        // Handled directly via onPointerUp in the Canvas Area div.
      }
    };

    if (draggingGuide || draggingElem || resizingElem || rotatingElem || isPanning) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggingGuide, draggingElem, resizingElem, rotatingElem, isPanning, zoom, pushToHistory]);

  const handleRulerMouseDown = (e: React.MouseEvent, type: 'h' | 'v') => {
     if (!artboardRef.current) return;
     const rect = artboardRef.current.getBoundingClientRect();
     const pos = type === 'h' ? (e.clientY - rect.top) / zoom : (e.clientX - rect.left) / zoom;
     setDraggingGuide({ type, pos, physicalPos: type === 'h' ? e.clientY : e.clientX });
     setSelectedGuide(null);
  };

  // Find active group and active element
  const prevActiveGroupRef = useRef<string | null>('g1');
  const lastHandledActiveGroupIdRef = useRef<string | null>('g1');
  
  let activeGroupId: string | null = null;
  let activeElementId: string | null = null;
  let activeElementData: any = null;
  
  if (selectedNodeId) {
    for (const group of treeData) {
      if (group.id === selectedNodeId) {
        activeGroupId = group.id;
        activeElementId = group.id;
        activeElementData = group;
        break;
      }
      if (group.children) {
        const findChild = (nodes: any[]): any => {
          for (const n of nodes) {
            if (n.id === selectedNodeId) return n;
            if (n.children) {
              const found = findChild(n.children);
              if (found) return found;
            }
          }
          return null;
        };
        const child = findChild(group.children);
        if (child) {
          activeGroupId = group.id;
          activeElementId = child.id;
          activeElementData = child;
          break;
        }
      }
    }
  }

  if (activeGroupId) {
    prevActiveGroupRef.current = activeGroupId;
  } else {
    activeGroupId = prevActiveGroupRef.current;
  }

  useEffect(() => {
    if (activeGroupId && activeGroupId !== lastHandledActiveGroupIdRef.current) {
      lastHandledActiveGroupIdRef.current = activeGroupId;
      setTreeData(prev => {
        let changed = false;
        const next = prev.map(g => {
          if (g.id === activeGroupId) {
            if (g.visible === false) { changed = true; return { ...g, visible: true }; }
            return g;
          } else {
            if (g.visible !== false) { changed = true; return { ...g, visible: false }; }
            return g;
          }
        });
        
        if (changed) {
          setTimeout(() => pushToHistory({ treeData: next }), 0);
          return next;
        }
        return prev;
      });
    }
  }, [activeGroupId, pushToHistory]);

  // Get current children to render
  const elementsWithGroup = treeData
    .filter(g => g.visible !== false && g.enabled !== false)
    .flatMap(g => (g.children || []).map((child: any) => ({ ...child, _groupLocked: g.locked === true })));

  // Generate Ruler Marks Dynamically based on Viewport
  const maxViewWidth = 4000;
  const maxViewHeight = 3000;
  
  let rulerStep = 100;
  if (zoom <= 0.25) rulerStep = 400;
  else if (zoom <= 0.5) rulerStep = 200;
  else if (zoom > 2) rulerStep = 50;

  // calculate logical left and right edge
  const logicalLeft = (-maxViewWidth / 2 - panOffset.x) / zoom + 1920 / 2;
  const logicalRight = (maxViewWidth / 2 - panOffset.x) / zoom + 1920 / 2;
  const startMarkH = Math.floor(logicalLeft / rulerStep) - 1;
  const endMarkH = Math.ceil(logicalRight / rulerStep) + 1;
  const horizontalMarks = Array.from({ length: Math.max(0, endMarkH - startMarkH + 1) }).map((_, i) => (i + startMarkH) * rulerStep);

  const logicalTop = (-maxViewHeight / 2 - panOffset.y) / zoom + 1080 / 2;
  const logicalBottom = (maxViewHeight / 2 - panOffset.y) / zoom + 1080 / 2;
  const startMarkV = Math.floor(logicalTop / rulerStep) - 1;
  const endMarkV = Math.ceil(logicalBottom / rulerStep) + 1;
  const verticalMarks = Array.from({ length: Math.max(0, endMarkV - startMarkV + 1) }).map((_, i) => (i + startMarkV) * rulerStep);

  return (
    <div className="flex flex-col h-screen w-full bg-[#0a0a0c] text-neutral-300 font-sans overflow-hidden notranslate" translate="no" onClick={() => setImageMenuOpenFor(null)}>
      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRefComponent} 
        onChange={(e) => {
          if (e.target.files && e.target.files[0] && activeElementId) {
            const url = URL.createObjectURL(e.target.files[0]);
            updateNodeProps(activeElementId, { imageUrl: url });
          }
          // Reset input so the same file can be selected again
          if (e.target) e.target.value = '';
        }}
      />
      
      {/* --- TOP BAR (Window Chrome) --- */}
      <div className="h-10 border-b border-[#2a2a2a] flex items-center justify-between px-3 shrink-0 bg-[#000000]">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-violet-600 rounded p-1">
              <Play size={14} className="text-white fill-white" />
            </div>
            <span className="text-sm font-bold tracking-wide text-white">UI编辑器</span>
          </div>
          {isMapLoaded && currentMapPath && (
            <span className="text-xs text-neutral-400">F: /{currentMapPath}</span>
          )}
        </div>
        <div className="flex items-center gap-4">
          <button className="text-neutral-300 hover:text-white transition-colors"><Minus size={16} /></button>
          <button className="text-neutral-300 hover:text-white transition-colors"><X size={16} /></button>
        </div>
      </div>

      {/* --- SECONDARY TOP BAR --- */}
      <div className="h-12 border-b border-[#2a2a2a] flex items-center px-4 justify-between shrink-0 bg-[#050505]">
        <div className="flex items-center gap-6">
          <button 
            className="text-sm font-medium hover:text-white text-neutral-300 transition-colors"
            onClick={handleLoadMapFile}
          >
            打开地图
          </button>
          <div className="flex items-center gap-4 text-neutral-400">
            <button className={`transition-colors ${isMapLoaded ? 'hover:text-white' : 'text-neutral-600 cursor-not-allowed'}`} disabled={!isMapLoaded} onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.click();
            }} title="保存"><FileText size={16} /></button>
            <button className={`transition-colors ${isMapLoaded && historyObj.index > 0 ? 'hover:text-white text-neutral-300' : 'text-neutral-600 cursor-not-allowed'}`} onClick={handleUndo} disabled={!isMapLoaded || historyObj.index === 0} title="撤销 (Undo)"><Undo size={16} /></button>
            <button className={`transition-colors ${isMapLoaded && historyObj.index < historyObj.history.length - 1 ? 'hover:text-white text-neutral-300' : 'text-neutral-600 cursor-not-allowed'}`} onClick={handleRedo} disabled={!isMapLoaded || historyObj.index === historyObj.history.length - 1} title="前进/重做 (Redo)"><Redo size={16} /></button>
          </div>
          <div className="w-px h-5 bg-[#2a2a2a] mx-2"></div>
          <div className="flex items-center gap-1">
            {[
              { id: 'type', icon: Type, title: '��本' },
              { id: 'image', icon: ImageIcon, title: '图片' },
              { id: 'list', icon: Square, title: '按钮' },
              { id: 'layout', icon: Layout, title: '画板' }
            ].map(tool => (
              <button 
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.effectAllowed = 'copy';
                  e.dataTransfer.setData('toolbar_tool', tool.id);
                  clearTimeout(longPressTimers.current[tool.id]);
                }}
                onPointerDown={() => {
                  longPressTimers.current[tool.id] = setTimeout(() => {
                    safeAddElementToCanvas(tool.id);
                  }, 500);
                }}
                onPointerUp={() => clearTimeout(longPressTimers.current[tool.id])}
                onPointerLeave={() => clearTimeout(longPressTimers.current[tool.id])}
                title={`长按添加${tool.title}，或拖拽到画布`}
                className={`p-1.5 rounded transition-colors ${!isMapLoaded ? 'text-neutral-600 cursor-not-allowed' : (activeTool === tool.id ? 'bg-[#2a2a2a] text-white' : 'text-neutral-400 hover:bg-[#1a1a1a] hover:text-white')}`}
                disabled={!isMapLoaded}
              >
                <tool.icon size={16} />
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button 
            className={`flex items-center gap-1 text-sm font-medium transition-colors ${isMapLoaded ? 'hover:text-white text-neutral-300' : 'text-neutral-600 cursor-not-allowed'}`}
            disabled={!isMapLoaded}
            onClick={() => {
              setPreviewVisibility({});
              setShowPreviewWindow(true);
            }}
          >
            <Play size={14} className="fill-current" />
            预览
          </button>
          <button 
            className="text-sm font-medium hover:text-white text-neutral-300 transition-colors"
            onClick={handleLoadMapFile}
          >
            导入
          </button>
          <button 
            className={`text-sm font-medium transition-colors ${isMapLoaded ? 'hover:text-white text-neutral-300' : 'text-neutral-600 cursor-not-allowed'}`}
            disabled={!isMapLoaded}
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.click();
            }}
          >
            导出
          </button>
        </div>
      </div>

      {/* --- MAIN WORKSPACE --- */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT PANEL (Layers) */}
        <div className="w-64 border-r border-[#2a2a2a] flex flex-col bg-[#050505] shrink-0">
          <div className="px-4 py-3 border-b border-[#2a2a2a]/50">
            <span className="text-xs font-bold text-neutral-400">画布层级</span>
          </div>
          
          <div className="px-3 py-2 flex items-center gap-2">
            <div className="flex-1 flex items-center bg-[#141414] border border-[#2a2a2a] rounded px-2 py-1.5">
              <Search size={14} className="text-neutral-500 mr-2" />
              <input 
                type="text" 
                maxLength={30}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索图层名称" 
                className="bg-transparent border-none text-xs w-full text-neutral-300 focus:outline-none"
              />
            </div>
            <button 
              className="p-1.5 text-neutral-400 hover:text-white border border-transparent hover:border-[#333] rounded transition-colors"
              onClick={handleAddCustomPanelGroup}
            >
              <Plus size={16} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-2">
            {(() => {
              const filterTree = (nodes: any[], query: string): any[] => {
                if (!query) return nodes;
                return nodes.map(node => {
                  const matches = node.title.toLowerCase().includes(query.toLowerCase());
                  const children = node.children ? filterTree(node.children, query) : [];
                  if (matches || children.length > 0) {
                    return { ...node, children, expanded: query ? true : node.expanded };
                  }
                  return null;
                }).filter(Boolean);
              };
              const filteredData = filterTree(treeData, searchQuery);
              return filteredData.map(node => (
                <TreeItem 
                  key={node.id} 
                  node={node} 
                  selectedNodeId={selectedNodeId}
                  onSelect={handleSelectNode}
                  onContextMenu={handleTreeContextMenu}
                  onToggleExpand={handleToggleExpand}
                  onRenameSubmit={handleRenameSubmit}
                  editingNodeId={editingNodeId}
                  dragOverId={dragOverId}
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onDragEnd={handleDragEnd}
                  onToggleVisibility={handleToggleVisibility}
                  onToggleLock={handleToggleLock}
                  isMapLoaded={isMapLoaded}
                />
              ));
            })()}
          </div>
        </div>

        {/* CENTER PANEL (Canvas area) */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#1a1a1a]">
          
          {/* Canvas Tools 2 */}
          <div className="px-4 py-2 border-b border-[#2a2a2a] bg-[#000000] flex items-center gap-6 text-xs text-neutral-400">
            <div className="relative">
              <div 
                className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors"
                onClick={() => setShowBgSettings(!showBgSettings)}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-violet-600"></div>
                <span>背景颜色</span>
              </div>
              
              {/* Background Settings Popover */}
              {showBgSettings && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-[#141414] border border-[#333] rounded shadow-xl p-3 z-50 animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-neutral-300">背景设置</span>
                    <button onClick={() => setShowBgSettings(false)} className="text-neutral-500 hover:text-white"><X size={14}/></button>
                  </div>
                  <div className="space-y-4">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={noBgImage}
                        onChange={(e) => {
                          setNoBgImage(e.target.checked);
                          if (e.target.checked) {
                            setBgOpacity(100);
                          }
                        }}
                        className="accent-violet-600 w-3.5 h-3.5" 
                      />
                      <span className="text-xs text-neutral-300">无背��图</span>
                    </label>
                    <button 
                      onClick={() => {
                        if (fileInputRef.current) fileInputRef.current.click();
                      }}
                      className="w-full py-2 bg-[#2a2a2a] hover:bg-[#333] border border-[#444] rounded text-xs text-neutral-300 flex items-center justify-center gap-2 transition-colors"
                    >
                      <ImageIcon size={14}/> 切换背景图片
                    </button>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      style={{ display: 'none' }} 
                      accept="image/*"
                      onChange={handleBgImageChange}
                    />
                    <div>
                      <div className="flex justify-between text-[10px] text-neutral-500 mb-1.5">
                        <span>背景透明度</span>
                        <span>{noBgImage ? 100 : bgOpacity}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0"
                        max="100"
                        value={noBgImage ? 100 : bgOpacity}
                        onChange={(e) => setBgOpacity(Number(e.target.value))}
                        disabled={noBgImage}
                        className={`w-full accent-violet-600 h-1 bg-[#333] rounded-full appearance-none ${noBgImage ? 'opacity-50 cursor-not-allowed' : ''}`} 
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <span>网格尺寸</span>
              <select 
                value={gridSize}
                onChange={(e) => setGridSize(e.target.value)}
                className="bg-white text-black border border-neutral-300 rounded px-2 py-0.5 outline-none w-24 text-xs h-6"
              >
                <option value="none">无</option>
                <option value="10">10*10</option>
                <option value="20">20*20</option>
                <option value="40">40*40</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span>缩放</span>
              <select 
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="bg-white text-black border border-neutral-300 rounded px-2 py-0.5 outline-none w-20 text-xs h-6"
              >
                {!ZOOM_LEVELS.some(z => Math.round(z * 100) === Math.round(zoom * 100)) && (
                  <option value={zoom}>{Math.round(zoom * 100)}%</option>
                )}
                {ZOOM_LEVELS.map((z) => (
                  <option key={z} value={Math.round(z * 100) === Math.round(zoom * 100) ? zoom : z}>{Math.round(z * 100)}%</option>
                ))}
              </select>
            </div>

            <div className="flex-1 flex justify-end text-neutral-500">
              分辨率: 1920*1080
            </div>
          </div>

          {/* Canvas Board with Rulers */}
          <div 
            className="flex-1 relative bg-[#1a1a1a] overflow-hidden" 
            ref={canvasContainerRef}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = 'copy';
            }}
            onDrop={(e) => {
              e.preventDefault();
              const toolId = e.dataTransfer.getData('toolbar_tool');
              if (toolId) {
                const rect = artboardRef.current?.getBoundingClientRect();
                if (rect) {
                  const logicalX = (e.clientX - rect.left) / zoom;
                  const logicalY = (e.clientY - rect.top) / zoom;
                  safeAddElementToCanvas(toolId, logicalX, logicalY);
                }
              }
            }}
            onMouseDown={() => setSelectedGuide(null)}
            onWheel={(e) => {
              // Continuous smooth zoom
              // Determine zoom factor based on deltaY
              // e.deltaY is usually ~100 for mouse wheel ticks, and much smaller/variable for trackpads
              const zoomFactor = Math.pow(0.999, e.deltaY);
              const newZoom = Math.max(0.25, Math.min(5, zoom * zoomFactor));
              
              if (newZoom !== zoom) {
                if (canvasContainerRef.current) {
                  const rect = canvasContainerRef.current.getBoundingClientRect();
                  const mx = e.clientX - rect.left - rect.width / 2;
                  const my = e.clientY - rect.top - rect.height / 2;
                  
                  const dx = mx - panOffset.x;
                  const dy = my - panOffset.y;
                  
                  setPanOffset({
                    x: mx - dx * (newZoom / zoom),
                    y: my - dy * (newZoom / zoom)
                  });
                }
                setZoom(newZoom);
              }
            }}
          >
            
            {/* Top Ruler */}
            <div 
              className="absolute top-0 left-6 right-0 h-6 bg-[#0a0a0c] border-b border-[#333] overflow-hidden cursor-row-resize z-20 select-none"
              onMouseDown={(e) => handleRulerMouseDown(e, 'h')}
            >
              <div 
                className="absolute h-full flex"
                style={{ 
                  left: `calc(50% - ${(1920 * zoom) / 2}px + ${panOffset.x}px)`,
                  transform: `translateX(${(horizontalMarks[0] ?? 0) * zoom}px)`
                }}
              >
                {horizontalMarks.map((mark) => (
                  <div key={mark} className="relative h-full flex-shrink-0 border-l border-[#333]" style={{ width: `${rulerStep * zoom}px` }}>
                    <span className="absolute top-0.5 left-1 text-[9px] text-neutral-500">{mark}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Left Ruler */}
            <div 
              className="absolute top-6 left-0 bottom-0 w-6 bg-[#0a0a0c] border-r border-[#333] overflow-hidden cursor-col-resize z-20 select-none"
              onMouseDown={(e) => handleRulerMouseDown(e, 'v')}
            >
              <div 
                className="absolute w-full flex flex-col"
                style={{ 
                  top: `calc(50% - ${(1080 * zoom) / 2}px + ${panOffset.y}px)`,
                  transform: `translateY(${(verticalMarks[0] ?? 0) * zoom}px)`
                }}
              >
                {verticalMarks.map((mark) => (
                  <div key={mark} className="relative w-full flex-shrink-0 border-t border-[#333]" style={{ height: `${rulerStep * zoom}px` }}>
                    <span className="absolute top-1 left-0.5 text-[9px] text-neutral-500" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>{mark}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top-Left Corner Block */}
            <div className="absolute top-0 left-0 w-6 h-6 bg-[#0a0a0c] border-b border-r border-[#333] z-30" />

            {/* Canvas Area */}
            <div 
              className={`absolute top-6 left-6 right-0 bottom-0 bg-[#1e1e1e] overflow-hidden ${isPanning ? 'cursor-grabbing' : 'cursor-default'}`}
              onContextMenu={(e) => e.preventDefault()}
              onPointerDown={(e) => {
                if (e.button === 2 || e.button === 1) {
                  e.preventDefault();
                  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                  setIsPanning({
                    startX: e.clientX,
                    startY: e.clientY,
                    initialX: panOffset.x,
                    initialY: panOffset.y,
                    pointerId: e.pointerId
                  });
                } else {
                  setSelectedGuide(null);
                  // Intentionally NOT clearing selectedNodeId here so clicking the grey area keeps the component selected
                }
              }}
              onPointerMove={(e) => {
                if (isPanning && isPanning.pointerId === e.pointerId) {
                  setPanOffset({
                    x: isPanning.initialX + (e.clientX - isPanning.startX),
                    y: isPanning.initialY + (e.clientY - isPanning.startY)
                  });
                }
              }}
              onPointerUp={(e) => {
                if (isPanning && isPanning.pointerId === e.pointerId) {
                  (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
                  setIsPanning(null);
                }
              }}
              onPointerCancel={(e) => {
                if (isPanning && isPanning.pointerId === e.pointerId) {
                  setIsPanning(null);
                }
              }}
            >
              <div 
                className="absolute w-full h-full pointer-events-none"
                style={{ transform: `translate(${panOffset.x}px, ${panOffset.y}px)` }}
              >
                {/* Artboard Container */}
                <div 
                  className="absolute top-1/2 left-1/2 pointer-events-auto origin-center"
                  style={{
                    width: '1920px', 
                    height: '1080px',
                    marginLeft: '-960px', 
                    marginTop: '-540px',
                    transform: `scale(${zoom})`
                  }}
                  ref={artboardRef}
                  onContextMenu={(e) => e.preventDefault()}
                  onPointerDown={(e) => {
                    if (e.button === 0) {
                      e.stopPropagation();
                      setSelectedNodeId(null);
                      setSelectedGuide(null);
                    }
                  }}
                >
                  <div 
                    className={`bg-[#111111] shadow-2xl relative w-full h-full border border-[#333] ${isPanning ? 'cursor-grabbing' : 'cursor-default'}`}
                  >
                    {/* Background Image Layer */}
                    {!noBgImage && bgImage && (
                      <div 
                        className="absolute inset-0 bg-cover bg-center pointer-events-none" 
                        style={{ 
                          backgroundImage: `url(${bgImage})`,
                          opacity: bgOpacity / 100 
                        }} 
                      />
                    )}

                    {/* Grid Layer */}
                    <div 
                      className="absolute inset-0 pointer-events-none"
                      style={{ 
                        backgroundImage: gridSize !== 'none' 
                          ? `linear-gradient(to right, rgba(56,189,248,0.3) ${zoom < 1 ? 1 / zoom : 1}px, transparent ${zoom < 1 ? 1 / zoom : 1}px), linear-gradient(to bottom, rgba(56,189,248,0.3) ${zoom < 1 ? 1 / zoom : 1}px, transparent ${zoom < 1 ? 1 / zoom : 1}px)` 
                          : 'none',
                        backgroundSize: gridSize !== 'none' ? `${gridSize}px ${gridSize}px` : 'auto'
                      }} 
                    />

                    {/* Content Wrapper */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      {(() => {
                        const renderCanvasNode = (elem: any, parentLocked: boolean = false): React.ReactNode[] => {
                          if (elem.visible === false || elem.enabled === false) return [];
                          
                          let nodes: React.ReactNode[] = [];
                          const isLocked = elem.locked === true || parentLocked;

                          if (elem.props) {
                            const isSelected = activeElementId === elem.id;
                            const isDraggingThis = draggingElem?.id === elem.id;
                            const isResizingThis = resizingElem?.id === elem.id;
                            
                            const x = isDraggingThis ? draggingElem.currentX : (isResizingThis ? resizingElem.currentX : (elem.props.x || 0));
                            const y = isDraggingThis ? draggingElem.currentY : (isResizingThis ? resizingElem.currentY : (elem.props.y || 0));
                            const w = isResizingThis ? resizingElem.currentW : (elem.props.w || 0);
                            const h = isResizingThis ? resizingElem.currentH : (elem.props.h || 0);
                            
                            const isRotatingThis = rotatingElem?.id === elem.id;
                            const rotation = isRotatingThis ? rotatingElem.currentRotation : (elem.props.rotation || 0);
                            
                            nodes.push(
                              <div 
                                key={elem.id}
                                className={`absolute flex items-center justify-center select-none pointer-events-auto ${isSelected ? 'border border-[#38bdf8]' : 'border border-transparent hover:border-white/50'} ${isLocked ? 'cursor-not-allowed' : 'cursor-move'}`}
                                style={{ 
                                  left: x, 
                                  top: y, 
                                  width: w, 
                                  height: h,
                                  backgroundColor: elem.componentType === 'button' ? '#4f46e5' : (elem.componentType === 'panel' ? (elem.props.backgroundColor || '#333333') : 'transparent'),
                                  borderRadius: elem.props?.borderRadius || '0',
                                  transform: `rotate(${rotation}deg) rotateY(${elem.props?.rotationY ?? 0}deg) scale(${elem.props?.scaleX ?? 1}, ${elem.props?.scaleY ?? 1})`,
                                  transformOrigin: 'center center',
                                  zIndex: elem.props?.maskable === false ? 99999 : undefined
                                }}
                              onPointerDown={(e) => {
                                if (isLocked) return;
                                if (e.button === 2) {
                                  e.preventDefault();
                                  setIsPanning({
                                    startX: e.clientX,
                                    startY: e.clientY,
                                    initialX: panOffset.x,
                                    initialY: panOffset.y
                                  });
                                  return;
                                }
                                e.stopPropagation();
                                setSelectedGuide(null);
                                setSelectedNodeId(elem.id);
                                setDraggingElem({
                                    id: elem.id,
                                    startX: e.clientX,
                                    startY: e.clientY,
                                    initialX: x,
                                    initialY: y,
                                    currentX: x,
                                    currentY: y
                                });
                              }}
                            >
                              {(elem.componentType === 'image' || elem.componentType === 'panel') && (
                                <div 
                                  className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden pointer-events-none z-0"
                                  style={{ backgroundColor: elem.props?.imageColor || 'transparent', borderRadius: 'inherit' }}
                                >
                                  {elem.props?.imageUrl ? (
                                    <ImageWithFallback 
                                      src={elem.props.imageUrl} 
                                      alt={elem.title} 
                                      className="w-full h-full object-cover" 
                                      style={elem.props?.imageColor ? { mixBlendMode: 'multiply' } : {}}
                                    />
                                  ) : (
                                    elem.componentType === 'image' && (
                                      <div className="w-full h-full border border-dashed border-neutral-600 flex items-center justify-center">
                                        <span className="text-neutral-500 text-xs">Image</span>
                                      </div>
                                    )
                                  )}
                                </div>
                              )}
                              {elem.componentType === 'text' && (
                                editingCanvasTextId === elem.id ? (
                                  <textarea
                                    autoFocus
                                    className="w-full h-full bg-transparent text-white text-sm font-medium tracking-widest outline-none border border-violet-500 rounded-sm px-1 cursor-text z-10 relative resize-none"
                                    defaultValue={elem.props?.text}
                                    style={{
                                      fontFamily: elem.props?.fontFamily === '黑体' ? '"SimHei", sans-serif' : (elem.props?.fontFamily === '宋体' ? '"SimSun", serif' : '"Microsoft YaHei", "微软雅黑", sans-serif'),
                                      fontWeight: elem.props?.fontWeight || 'normal',
                                      fontStyle: elem.props?.fontStyle === 'italic' ? 'oblique' : 'normal',
                                      textDecoration: elem.props?.textDecoration || 'none',
                                      fontSize: `${elem.props?.fontSize ?? 14}px`,
                                      lineHeight: elem.props?.lineHeight ? `${elem.props.lineHeight}px` : 'normal',
                                      color: elem.props?.fontColor || '#ffffff',
                                      textAlign: elem.props?.textAlign || 'left',
                                      overflowX: elem.props?.overflowX === '截断' ? 'hidden' : (elem.props?.overflowX === '溢出' ? 'visible' : 'auto'),
                                      overflowY: elem.props?.overflowY === '截断' ? 'hidden' : 'visible',
                                      whiteSpace: elem.props?.overflowX === '换行' || !elem.props?.overflowX ? 'pre-wrap' : 'pre',
                                    }}
                                    onBlur={(e) => {
                                      updateNodeProps(elem.id, { text: e.target.value });
                                      setEditingCanvasTextId(null);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        updateNodeProps(elem.id, { text: e.currentTarget.value });
                                        setEditingCanvasTextId(null);
                                      }
                                    }}
                                    onPointerDown={e => e.stopPropagation()}
                                  />
                                ) : (
                                  <span 
                                    className="text-white text-sm font-medium tracking-widest flex w-full h-full z-10 relative whitespace-pre-wrap"
                                    style={{
                                      fontFamily: elem.props?.fontFamily === '黑体' ? '"SimHei", sans-serif' : (elem.props?.fontFamily === '宋体' ? '"SimSun", serif' : '"Microsoft YaHei", "微软雅黑", sans-serif'),
                                      fontWeight: elem.props?.fontWeight || 'normal',
                                      fontStyle: elem.props?.fontStyle === 'italic' ? 'oblique' : 'normal',
                                      textDecoration: elem.props?.textDecoration || 'none',
                                      fontSize: `${elem.props?.fontSize ?? 14}px`,
                                      lineHeight: elem.props?.lineHeight ? `${elem.props.lineHeight}px` : 'normal',
                                      color: elem.props?.fontColor || '#ffffff',
                                      justifyContent: elem.props?.textAlign === 'center' ? 'center' : (elem.props?.textAlign === 'right' ? 'flex-end' : 'flex-start'),
                                      alignItems: elem.props?.verticalAlign === 'middle' ? 'center' : (elem.props?.verticalAlign === 'bottom' ? 'flex-end' : 'flex-start'),
                                      textAlign: elem.props?.textAlign || 'left',
                                      overflowX: elem.props?.overflowX === '截断' ? 'hidden' : (elem.props?.overflowX === '溢出' ? 'visible' : 'auto'),
                                      overflowY: elem.props?.overflowY === '截断' ? 'hidden' : 'visible',
                                      whiteSpace: elem.props?.overflowX === '溢出' || elem.props?.overflowX === '截断' ? 'pre' : 'pre-wrap',
                                    }}
                                    onDoubleClick={(e) => {
                                      e.stopPropagation();
                                      setEditingCanvasTextId(elem.id);
                                    }}
                                  >
                                    {elem.props?.text}
                                  </span>
                                )
                              )}
                              {elem.componentType === 'button' && (
                                <span className="text-white text-sm font-medium z-10 relative">{elem.props?.text}</span>
                              )}

                              {/* Selection Handles */}
                              {isSelected && !isLocked && (
                                <>
                                  {(elem.componentType === 'image' || elem.componentType === 'text') && (
                                    <>
                                      {/* Rotation Handle */}
                                      <div 
                                        className="absolute -top-8 left-1/2 -ml-1.5 w-3 h-3 bg-white border border-[#38bdf8] rounded-full z-10 cursor-crosshair flex items-center justify-center" 
                                        onPointerDown={(e) => { 
                                          e.stopPropagation(); 
                                          const rect = (e.target as HTMLElement).parentElement?.getBoundingClientRect();
                                          if (rect) {
                                            const centerX = rect.left + rect.width / 2;
                                            const centerY = rect.top + rect.height / 2;
                                            const startAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * 180 / Math.PI;
                                            setRotatingElem({ id: elem.id, startAngle, initialRotation: rotation, centerX, centerY, currentRotation: rotation });
                                          }
                                        }} 
                                      />
                                      {/* Rotation line */}
                                      <div className="absolute -top-8 left-1/2 w-[1px] h-6 bg-[#38bdf8] z-0" />
                                    </>
                                  )}
                                  <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border border-[#38bdf8] z-10 cursor-nwse-resize" onPointerDown={(e) => { e.stopPropagation(); setResizingElem({ id: elem.id, startX: e.clientX, startY: e.clientY, initialX: x, initialY: y, initialW: w, initialH: h, handle: 'nw', currentX: x, currentY: y, currentW: w, currentH: h }); }} />
                                  <div className="absolute -top-1.5 left-1/2 -ml-1.5 w-3 h-3 bg-white border border-[#38bdf8] z-10 cursor-ns-resize" onPointerDown={(e) => { e.stopPropagation(); setResizingElem({ id: elem.id, startX: e.clientX, startY: e.clientY, initialX: x, initialY: y, initialW: w, initialH: h, handle: 'n', currentX: x, currentY: y, currentW: w, currentH: h }); }} />
                                  <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border border-[#38bdf8] z-10 cursor-nesw-resize" onPointerDown={(e) => { e.stopPropagation(); setResizingElem({ id: elem.id, startX: e.clientX, startY: e.clientY, initialX: x, initialY: y, initialW: w, initialH: h, handle: 'ne', currentX: x, currentY: y, currentW: w, currentH: h }); }} />
                                  <div className="absolute top-1/2 -mt-1.5 -right-1.5 w-3 h-3 bg-white border border-[#38bdf8] z-10 cursor-ew-resize" onPointerDown={(e) => { e.stopPropagation(); setResizingElem({ id: elem.id, startX: e.clientX, startY: e.clientY, initialX: x, initialY: y, initialW: w, initialH: h, handle: 'e', currentX: x, currentY: y, currentW: w, currentH: h }); }} />
                                  <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border border-[#38bdf8] z-10 cursor-nwse-resize" onPointerDown={(e) => { e.stopPropagation(); setResizingElem({ id: elem.id, startX: e.clientX, startY: e.clientY, initialX: x, initialY: y, initialW: w, initialH: h, handle: 'se', currentX: x, currentY: y, currentW: w, currentH: h }); }} />
                                  <div className="absolute -bottom-1.5 left-1/2 -ml-1.5 w-3 h-3 bg-white border border-[#38bdf8] z-10 cursor-ns-resize" onPointerDown={(e) => { e.stopPropagation(); setResizingElem({ id: elem.id, startX: e.clientX, startY: e.clientY, initialX: x, initialY: y, initialW: w, initialH: h, handle: 's', currentX: x, currentY: y, currentW: w, currentH: h }); }} />
                                  <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border border-[#38bdf8] z-10 cursor-nesw-resize" onPointerDown={(e) => { e.stopPropagation(); setResizingElem({ id: elem.id, startX: e.clientX, startY: e.clientY, initialX: x, initialY: y, initialW: w, initialH: h, handle: 'sw', currentX: x, currentY: y, currentW: w, currentH: h }); }} />
                                  <div className="absolute top-1/2 -mt-1.5 -left-1.5 w-3 h-3 bg-white border border-[#38bdf8] z-10 cursor-ew-resize" onPointerDown={(e) => { e.stopPropagation(); setResizingElem({ id: elem.id, startX: e.clientX, startY: e.clientY, initialX: x, initialY: y, initialW: w, initialH: h, handle: 'w', currentX: x, currentY: y, currentW: w, currentH: h }); }} />
                                </>
                              )}
                            </div>
                          );
                          }
                          
                          if (elem.children) {
                            elem.children.forEach((child: any) => {
                              nodes = nodes.concat(renderCanvasNode(child, isLocked));
                            });
                          }
                          
                          return nodes;
                        };

                        return elementsWithGroup.flatMap((elem: any) => renderCanvasNode(elem, elem._groupLocked));
                      })()}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Guides and Dragging Guides Overlay */}
            <div className="absolute inset-0 pointer-events-none z-40">
              {/* Guides */}
              {hGuides.map((y, i) => {
                if (draggingGuide?.type === 'h' && draggingGuide.index === i) return null;
                const isSelected = selectedGuide?.type === 'h' && selectedGuide.index === i;
                const physicalY = `calc(50% + 12px - ${(1080 * zoom) / 2}px + ${panOffset.y}px + ${y * zoom}px)`;
                return (
                  <div 
                    key={`h-${i}`} 
                    className="absolute left-0 right-0 h-3 -mt-1.5 cursor-row-resize pointer-events-auto group flex items-center justify-center" 
                    style={{ top: physicalY }}
                    onMouseDown={(e) => { 
                      if (e.button === 2) {
                        e.preventDefault();
                        setIsPanning({ startX: e.clientX, startY: e.clientY, initialX: panOffset.x, initialY: panOffset.y });
                        return;
                      }
                      e.stopPropagation(); 
                      setSelectedGuide({ type: 'h', index: i }); 
                      setDraggingGuide({ type: 'h', pos: y, physicalPos: e.clientY, index: i }); 
                    }}
                  >
                    <div className={`w-full group-hover:bg-[#60cfff] group-hover:h-[2px] ${isSelected ? 'bg-[#60cfff] h-[2px]' : 'bg-[#38bdf8] h-px'}`} />
                    <div className={`absolute left-12 -top-5 bg-[#60cfff] text-black text-[10px] px-1.5 py-0.5 rounded pointer-events-none font-medium shadow-sm ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      {Math.round(y)}
                    </div>
                  </div>
                );
              })}
              {vGuides.map((x, i) => {
                if (draggingGuide?.type === 'v' && draggingGuide.index === i) return null;
                const isSelected = selectedGuide?.type === 'v' && selectedGuide.index === i;
                const physicalX = `calc(50% + 12px - ${(1920 * zoom) / 2}px + ${panOffset.x}px + ${x * zoom}px)`;
                return (
                  <div 
                    key={`v-${i}`} 
                    className="absolute top-0 bottom-0 w-3 -ml-1.5 cursor-col-resize pointer-events-auto group flex flex-col items-center justify-start" 
                    style={{ left: physicalX }}
                    onMouseDown={(e) => { 
                      if (e.button === 2) {
                        e.preventDefault();
                        setIsPanning({ startX: e.clientX, startY: e.clientY, initialX: panOffset.x, initialY: panOffset.y });
                        return;
                      }
                      e.stopPropagation(); 
                      setSelectedGuide({ type: 'v', index: i }); 
                      setDraggingGuide({ type: 'v', pos: x, physicalPos: e.clientX, index: i }); 
                    }}
                  >
                    <div className={`h-full group-hover:bg-[#60cfff] group-hover:w-[2px] ${isSelected ? 'bg-[#60cfff] w-[2px]' : 'bg-[#38bdf8] w-px'}`} />
                    <div className={`absolute top-12 left-3 bg-[#60cfff] text-black text-[10px] px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap font-medium shadow-sm ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      {Math.round(x)}
                    </div>
                  </div>
                );
              })}

              {/* Dragging Active Guide Line */}
              {draggingGuide?.type === 'h' && (
                <div 
                  className="absolute left-0 right-0 h-3 -mt-1.5 flex items-center justify-center" 
                  style={{ top: `calc(50% + 12px - ${(1080 * zoom) / 2}px + ${panOffset.y}px + ${draggingGuide.pos * zoom}px)` }}
                >
                  <div className="w-full h-[2px] bg-[#60cfff] shadow-[0_0_4px_rgba(96,207,255,0.5)]" />
                  <div className="absolute left-12 -top-5 bg-[#60cfff] text-black text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap font-medium shadow-sm">
                    {Math.round(draggingGuide.pos)}
                  </div>
                </div>
              )}
              {draggingGuide?.type === 'v' && (
                <div 
                  className="absolute top-0 bottom-0 w-3 -ml-1.5 flex flex-col items-center justify-start" 
                  style={{ left: `calc(50% + 12px - ${(1920 * zoom) / 2}px + ${panOffset.x}px + ${draggingGuide.pos * zoom}px)` }}
                >
                  <div className="h-full w-[2px] bg-[#60cfff] shadow-[0_0_4px_rgba(96,207,255,0.5)]" />
                  <div className="absolute top-12 left-3 bg-[#60cfff] text-black text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap font-medium shadow-sm">
                    {Math.round(draggingGuide.pos)}
                  </div>
                </div>
              )}
            </div>
            </div>
          </div>

        {/* RIGHT PANEL (Properties / Events) */}
        <div className="w-[340px] border-l border-[#2a2a2a] flex flex-col bg-[#050505] shrink-0">
          
          {/* Tabs */}
          <div className="flex border-b border-[#2a2a2a] h-10 shrink-0 bg-[#000000]">
            <button 
              className={`flex-1 flex justify-center items-center text-xs font-bold transition-colors ${activeTab === 'properties' ? 'bg-violet-600 text-white' : 'text-neutral-400 hover:text-white'}`}
              onClick={() => setActiveTab('properties')}
            >
              属性
            </button>
            <button 
              className={`flex-1 flex justify-center items-center text-xs font-bold transition-colors ${activeTab === 'events' ? 'bg-violet-600 text-white' : 'text-neutral-400 hover:text-white'}`}
              onClick={() => setActiveTab('events')}
            >
              事件
            </button>
          </div>

          {/* Properties Content */}
          {activeTab === 'properties' && (
            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">
              
              {false ? (
                {/*��性' : null}
                */}
              ) : null}
              {!activeElementData ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>
                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>
                </div>
              ) : activeElementData.type === 'group' ? (
                <>
                  <PropertySection 
                    title="基础属性" 
                    hasCheckbox={true} 
                    checked={activeElementData.enabled !== false} 
                    onCheckedChange={(c) => updateNodeData(activeElementData.id, { enabled: c })}
                  >
                    <FormRow label="控件类型">
                      <WhiteInput value="panel" readOnly />
                    </FormRow>
                    <FormRow label="控件名称">
                      <ComponentNameInput 
                        initialName={activeElementData.title}
                        nodeId={activeElementData.id}
                        onSubmit={handleRenameSubmit}
                      />
                    </FormRow>
                  </PropertySection>
                </>
              ) : (
                <>
                  {/* 1. Basic Properties */}
                  <PropertySection 
                    title="基础属性" 
                    hasCheckbox={true} 
                    checked={activeElementData.enabled !== false} 
                    onCheckedChange={(c) => updateNodeData(activeElementData.id, { enabled: c })}
                    showWarning={activeElementData.title === '游戏逻辑图片'}
                    warningText="此组件显示受游戏逻辑影响"
                  >
                    <FormRow label="控件类型">
                      <WhiteInput value={activeElementData.componentType || '组件'} readOnly />
                    </FormRow>
                    <FormRow label="控件名称">
                      <ComponentNameInput 
                        initialName={activeElementData.title}
                        nodeId={activeElementData.id}
                        onSubmit={handleRenameSubmit}
                      />
                    </FormRow>
                  </PropertySection>

                  {/* 2. Position Properties */}
                  <PropertySection title="位置属性" hasCheckbox={false}>
                    {(() => {
                      const isDraggingThis = draggingElem?.id === activeElementData.id;
                      const isResizingThis = resizingElem?.id === activeElementData.id;
                      const isRotatingThis = rotatingElem?.id === activeElementData.id;
                      
                      const displayX = isDraggingThis ? draggingElem.currentX : (isResizingThis ? resizingElem.currentX : (activeElementData.props?.x || 0));
                      const displayY = isDraggingThis ? draggingElem.currentY : (isResizingThis ? resizingElem.currentY : (activeElementData.props?.y || 0));
                      const displayW = isResizingThis ? resizingElem.currentW : (activeElementData.props?.w || 0);
                      const displayH = isResizingThis ? resizingElem.currentH : (activeElementData.props?.h || 0);
                      
                      const originalW = activeElementData.props?.originalW || activeElementData.props?.w || 100;
                      const originalH = activeElementData.props?.originalH || activeElementData.props?.h || 100;
                      const displayScaleX = activeElementData.props?.scaleX ?? 1;
                      const displayScaleY = activeElementData.props?.scaleY ?? 1;

                      const displayRotation = isRotatingThis ? rotatingElem.currentRotation : (activeElementData.props?.rotation ?? 0);
                      const displayRotationY = activeElementData.props?.rotationY ?? 0;

                      return (
                        <>
                          <FormRow label="相对位置">
                            <div className="flex items-center gap-2 w-full">
                              <div className="flex items-center w-full">
                                <span className="text-[10px] text-neutral-500 mr-1.5">X</span>
                                <WhiteInput 
                                  value={Math.round(displayX)} 
                                  onChange={(e: any) => updateNodeProps(activeElementData.id, { x: Number(e.target.value) || 0 })}
                                />
                              </div>
                              <div className="flex items-center w-full">
                                <span className="text-[10px] text-neutral-500 mr-1.5">Y</span>
                                <WhiteInput 
                                  value={Math.round(displayY)} 
                                  onChange={(e: any) => updateNodeProps(activeElementData.id, { y: Number(e.target.value) || 0 })}
                                />
                              </div>
                            </div>
                          </FormRow>

                          <FormRow label="大小">
                            <div className="flex items-center gap-2 w-full">
                              <div className="flex items-center w-full">
                                <span className="text-[10px] text-neutral-500 mr-1.5">宽</span>
                                <WhiteInput 
                                  value={Math.round(displayW)} 
                                  onChange={(e: any) => updateNodeProps(activeElementData.id, { w: Number(e.target.value) || 0 })}
                                />
                              </div>
                              <div className="flex items-center w-full">
                                <span className="text-[10px] text-neutral-500 mr-1.5">高</span>
                                <WhiteInput 
                                  value={Math.round(displayH)} 
                                  onChange={(e: any) => updateNodeProps(activeElementData.id, { h: Number(e.target.value) || 0 })}
                                />
                              </div>
                            </div>
                          </FormRow>

                          <div className="flex items-start mb-4 mt-2">
                  <span className="text-xs text-neutral-300 font-medium w-20 pt-1">锚点</span>
                  <div className="flex-1 flex items-center gap-4">
                    {/* 3x3 Grid */}
                    <div className="grid grid-cols-3 gap-1.5 w-14 h-14 p-1">
                      {[0,1,2,3,4,5,6,7,8].map(i => (
                        <div key={i} className={`w-3 h-3 rounded-[2px] ${i === 4 ? 'bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.6)]' : 'bg-[#333] hover:bg-[#444] cursor-pointer'}`} />
                      ))}
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] text-neutral-400">相对父元素</span>
                      <span className="text-[11px] text-neutral-400">中</span>
                    </div>
                  </div>
                </div>

                <FormRow label="旋转">
                  <div className="flex items-center gap-2 w-full">
                    <div className="flex items-center w-full">
                      <span className="text-[10px] text-neutral-500 mr-1.5">X</span>
                      <WhiteInput 
                        value={Math.round(displayRotation)} 
                        onChange={(e: any) => updateNodeProps(activeElementData.id, { rotation: Number(e.target.value) || 0 })}
                      />
                    </div>
                    <div className="flex items-center w-full">
                      <span className="text-[10px] text-neutral-500 mr-1.5">Y</span>
                      <WhiteInput 
                        value={Math.round(displayRotationY)} 
                        onChange={(e: any) => updateNodeProps(activeElementData.id, { rotationY: Number(e.target.value) || 0 })}
                      />
                    </div>
                  </div>
                </FormRow>

                <FormRow label="缩放">
                  <div className="flex items-center gap-2 w-full">
                    <div className="flex items-center w-full">
                      <span className="text-[10px] text-neutral-500 mr-1.5">X</span>
                      <WhiteInput 
                        value={displayScaleX} 
                        onChange={(e: any) => {
                          const sx = Number(e.target.value) || 0;
                          updateNodeProps(activeElementData.id, { scaleX: sx });
                        }}
                      />
                    </div>
                    <div className="flex items-center w-full">
                      <span className="text-[10px] text-neutral-500 mr-1.5">Y</span>
                      <WhiteInput 
                        value={displayScaleY} 
                        onChange={(e: any) => {
                          const sy = Number(e.target.value) || 0;
                          updateNodeProps(activeElementData.id, { scaleY: sy });
                        }}
                      />
                    </div>
                  </div>
                </FormRow>
                </>
              );
            })()}
          </PropertySection>

          {/* 3. Specific Properties based on Type */}
                  {activeElementData.componentType === 'text' && (
                    <PropertySection title="文本属性" hasCheckbox={true}>
                      <div className="mb-4">
                        <span className="text-xs text-neutral-300 font-medium block mb-2">文本</span>
                        <textarea 
                          className="w-full h-20 bg-white border border-transparent rounded-sm p-2 text-xs text-black resize-none focus:outline-none focus:ring-1 focus:ring-violet-500"
                          placeholder="请输入内容"
                          value={activeElementData.props?.text || ''}
                          onChange={(e: any) => updateNodeProps(activeElementData.id, { text: e.target.value })}
                        ></textarea>
                      </div>
                      
                      <div className="text-xs font-bold text-white mb-3">字体</div>

                      <FormRow label="字体资源">
                        <WhiteSelect 
                          options={["系统默认", "黑体", "宋体"]} 
                          value={activeElementData.props?.fontFamily || "系统默认"}
                          onChange={(val) => updateNodeProps(activeElementData.id, { fontFamily: val })}
                        />
                      </FormRow>
      
                      <FormRow label="字体样式">
                        <div className="flex items-center gap-3 text-neutral-400 w-full">
                          <Bold 
                            size={14} 
                            className={`cursor-pointer ${activeElementData.props?.fontWeight === 'bold' ? 'text-[#3b82f6]' : 'hover:text-white'}`} 
                            onClick={() => updateNodeProps(activeElementData.id, { fontWeight: activeElementData.props?.fontWeight === 'bold' ? 'normal' : 'bold' })} 
                          />
                          <Italic 
                            size={14} 
                            className={`cursor-pointer ${activeElementData.props?.fontStyle === 'italic' ? 'text-[#3b82f6]' : 'hover:text-white'}`} 
                            onClick={() => updateNodeProps(activeElementData.id, { fontStyle: activeElementData.props?.fontStyle === 'italic' ? 'normal' : 'italic' })} 
                          />
                          <Underline 
                            size={14} 
                            className={`cursor-pointer ${activeElementData.props?.textDecoration === 'underline' ? 'text-[#3b82f6]' : 'hover:text-white'}`} 
                            onClick={() => updateNodeProps(activeElementData.id, { textDecoration: activeElementData.props?.textDecoration === 'underline' ? 'none' : 'underline' })} 
                          />
                        </div>
                      </FormRow>

                      <FormRow label="字体大小">
                        <WhiteInput 
                          value={activeElementData.props?.fontSize ?? 14} 
                          onChange={(e: any) => {
                            const val = e.target.value.replace(/\D/g, ''); // only digits
                            if (val === '') {
                              updateNodeProps(activeElementData.id, { fontSize: undefined });
                              return;
                            }
                            const num = parseInt(val, 10);
                            if (!isNaN(num)) {
                              updateNodeProps(activeElementData.id, { fontSize: Math.min(99999, Math.max(0, num)) });
                            }
                          }} 
                        />
                      </FormRow>

                      <FormRow label="行尺寸">
                        <WhiteInput 
                          value={activeElementData.props?.lineHeight ?? ''} 
                          placeholder="自动"
                          onChange={(e: any) => {
                            const val = e.target.value.replace(/\D/g, ''); // only digits
                            if (val === '') {
                              updateNodeProps(activeElementData.id, { lineHeight: undefined });
                              return;
                            }
                            const num = parseInt(val, 10);
                            if (!isNaN(num)) {
                              updateNodeProps(activeElementData.id, { lineHeight: Math.min(99999, Math.max(0, num)) });
                            }
                          }} 
                        />
                      </FormRow>

                      <FormRow label="富文本">
                        <SmallCheckbox 
                          checked={activeElementData.props?.richText === true} 
                          onChange={(c) => updateNodeProps(activeElementData.id, { richText: c })} 
                        />
                      </FormRow>

                      <FormRow label="排版">
                        <div className="flex items-center justify-between w-full">
                          <div className="flex gap-2 text-neutral-400">
                            <AlignLeft size={14} className={`cursor-pointer ${activeElementData.props?.textAlign === 'left' || !activeElementData.props?.textAlign ? 'text-[#3b82f6]' : 'hover:text-white'}`} onClick={() => updateNodeProps(activeElementData.id, { textAlign: 'left' })} />
                            <AlignCenter size={14} className={`cursor-pointer ${activeElementData.props?.textAlign === 'center' ? 'text-[#3b82f6]' : 'hover:text-white'}`} onClick={() => updateNodeProps(activeElementData.id, { textAlign: 'center' })} />
                            <AlignRight size={14} className={`cursor-pointer ${activeElementData.props?.textAlign === 'right' ? 'text-[#3b82f6]' : 'hover:text-white'}`} onClick={() => updateNodeProps(activeElementData.id, { textAlign: 'right' })} />
                          </div>
                          <div className="flex gap-2 text-neutral-400">
                            <AlignStartVertical size={14} className={`cursor-pointer ${activeElementData.props?.verticalAlign === 'top' || !activeElementData.props?.verticalAlign ? 'text-[#3b82f6]' : 'hover:text-white'}`} onClick={() => updateNodeProps(activeElementData.id, { verticalAlign: 'top' })} />
                            <AlignCenterVertical size={14} className={`cursor-pointer ${activeElementData.props?.verticalAlign === 'middle' ? 'text-[#3b82f6]' : 'hover:text-white'}`} onClick={() => updateNodeProps(activeElementData.id, { verticalAlign: 'middle' })} />
                            <AlignEndVertical size={14} className={`cursor-pointer ${activeElementData.props?.verticalAlign === 'bottom' ? 'text-[#3b82f6]' : 'hover:text-white'}`} onClick={() => updateNodeProps(activeElementData.id, { verticalAlign: 'bottom' })} />
                          </div>
                        </div>
                      </FormRow>

                      <FormRow label="水平溢出">
                        <WhiteSelect 
                          options={["溢出", "截断", "换行"]} 
                          value={activeElementData.props?.overflowX || "换行"}
                          onChange={(val) => updateNodeProps(activeElementData.id, { overflowX: val })}
                        />
                      </FormRow>

                      <FormRow label="垂直溢出">
                        <WhiteSelect 
                          options={["溢出", "截断", "换行"]} 
                          value={activeElementData.props?.overflowY || "换行"}
                          onChange={(val) => updateNodeProps(activeElementData.id, { overflowY: val })}
                        />
                      </FormRow>
      
                      <FormRow label="颜色">
                        <ColorPickerField color={activeElementData.props?.fontColor || "#ffffff"} onChange={(c) => updateNodeProps(activeElementData.id, { fontColor: c })} />
                      </FormRow>

                      <FormRow label="可遮盖">
                        <SmallCheckbox 
                          checked={activeElementData.props?.maskable !== false} 
                          onChange={(c) => updateNodeProps(activeElementData.id, { maskable: c })} 
                        />
                      </FormRow>
                    </PropertySection>
                  )}
                  
                  {(activeElementData.componentType === 'image' || activeElementData.componentType === 'panel') && (
                    <PropertySection title="图片属性" hasCheckbox={true}>
                      <FormRow label="源图片">
                        <div className="flex items-center bg-white border border-transparent rounded-sm pl-2 py-0.5 text-xs text-black w-full relative">
                          <ImageIcon size={12} className="text-neutral-500 mr-1.5" />
                          <input 
                            type="text"
                            value={activeElementData.props?.imageUrl || ''} 
                            readOnly
                            placeholder="无图片"
                            className="bg-transparent border-none outline-none flex-1 w-0 truncate"
                          />
                          <button 
                            className="px-1.5 text-neutral-500 hover:text-black border-l border-neutral-200 cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setImageMenuOpenFor(imageMenuOpenFor === activeElementData.id ? null : activeElementData.id);
                            }}
                          >
                            ...
                          </button>
                          {imageMenuOpenFor === activeElementData.id && (
                            <div className="absolute right-0 top-full mt-1 bg-[#2a2a2a] border border-[#444] rounded shadow-lg z-50 text-white w-24 overflow-hidden">
                               <div className="px-3 py-2 text-xs hover:bg-[#38bdf8] hover:text-black cursor-pointer" onClick={(e) => {
                                 e.stopPropagation();
                                 if (fileInputRefComponent.current) fileInputRefComponent.current.click();
                                 setImageMenuOpenFor(null);
                               }}>本地上传</div>
                               <div className="px-3 py-2 text-xs hover:bg-[#38bdf8] hover:text-black cursor-pointer" onClick={(e) => {
                                 e.stopPropagation();
                                 updateNodeProps(activeElementData.id, {imageUrl: ''}); 
                                 setImageMenuOpenFor(null);
                               }}>无图片</div>
                            </div>
                          )}
                        </div>
                      </FormRow>
                      <FormRow label="图片颜色">
                        <div className="flex items-center gap-2">
                          <input 
                            type="color" 
                            value={activeElementData.props?.imageColor || '#000000'} 
                            onChange={(e) => updateNodeProps(activeElementData.id, { imageColor: e.target.value })}
                            className="w-16 h-6 p-0 border border-[#333] rounded cursor-pointer bg-transparent"
                          />
                          {activeElementData.props?.imageColor && (
                            <button onClick={() => updateNodeProps(activeElementData.id, { imageColor: '' })} className="text-xs text-neutral-500 hover:text-white">清除</button>
                          )}
                        </div>
                      </FormRow>
                      <FormRow label="可遮盖">
                        <SmallCheckbox defaultChecked={true} />
                      </FormRow>
                      <FormRow label="图片风格">
                        <WhiteSelect options={["切片", "平铺", "填充"]} defaultValue="切片" />
                      </FormRow>
                      <FormRow label="九宫格缩放">
                        <Paintbrush size={16} className="text-neutral-400 cursor-pointer hover:text-white" />
                      </FormRow>
                      <FormRow label="填充中心">
                        <SmallCheckbox defaultChecked={true} />
                      </FormRow>
                      <FormRow label="每单位像素乘数">
                        <WhiteInput defaultValue="0" />
                      </FormRow>
                    </PropertySection>
                  )}

                  {activeElementData.componentType === 'button' && (
                    <PropertySection title="按钮属性" hasCheckbox={true}>
                      <FormRow label="是否可点击">
                        <SmallCheckbox defaultChecked={true} />
                      </FormRow>
                      <FormRow label="过渡">
                        <WhiteSelect options={["颜色色彩", "图片交换", "动画"]} defaultValue="颜色色彩" />
                      </FormRow>
                      <FormRow label="图像目标">
                        <WhiteInput defaultValue="图像目标子控件" />
                      </FormRow>
                      <FormRow label="正常颜色">
                        <ColorPickerField color="#ffffff" />
                      </FormRow>
                      <FormRow label="悬停颜色">
                        <ColorPickerField color="#d1d5db" />
                      </FormRow>
                      <FormRow label="颜色按下">
                        <ColorPickerField color="#9ca3af" />
                      </FormRow>
                      <FormRow label="选择颜色">
                        <ColorPickerField color="#ffffff" />
                      </FormRow>
                      <FormRow label="已取消颜色">
                        <ColorPickerField color="#4b5563" />
                      </FormRow>
                      <FormRow label="色彩乘数">
                        <WhiteInput defaultValue="0.1" />
                      </FormRow>
                      <FormRow label="淡化持续时间">
                        <WhiteInput defaultValue="0.1" />
                      </FormRow>
                    </PropertySection>
                  )}

                  {/* Key Value Attributes Section */}
                  {!['g1', 'g2', 'g3'].includes(activeGroupId || '') ? (
                    !activeElementData.props?.hasKeyAttribute ? (
                      <div className="px-4 py-4 mt-2 border-t border-[#2a2a2a] flex justify-center">
                        <button 
                          className="py-1.5 bg-[#2a2a2a] hover:bg-[#3a3a3a] text-xs text-white rounded transition-colors w-full border border-[#444]"
                          onClick={() => updateNodeProps(activeElementData.id, { hasKeyAttribute: true, keyType: '字符串', keyName: '', keyEnabled: true })}
                        >
                          添加key值属性
                        </button>
                      </div>
                    ) : (
                      <PropertySection 
                        title="key值属性" 
                        hasCheckbox={true} 
                        checked={activeElementData.props?.keyEnabled !== false}
                        onCheckedChange={(c) => updateNodeProps(activeElementData.id, { keyEnabled: c })}
                        onDelete={() => updateNodeProps(activeElementData.id, { hasKeyAttribute: false })}
                      >
                        <FormRow label="key类型">
                          <WhiteSelect 
                            options={["数值", "字符串"]} 
                            value={activeElementData.props?.keyType || '字符串'} 
                            onChange={(v) => updateNodeProps(activeElementData.id, { keyType: v })} 
                          />
                        </FormRow>
                        <FormRow label="key名称">
                          <WhiteInput 
                            value={activeElementData.props?.keyName || ''} 
                            onChange={(e: any) => updateNodeProps(activeElementData.id, { keyName: e.target.value })}
                          />
                        </FormRow>
                      </PropertySection>
                    )
                  ) : null}
                </>
              )}
              
            </div>
          )}

          {activeTab === 'events' && (
            <EventPanel 
              activeElementData={activeElementData} 
              updateNodeProps={updateNodeProps} 
              treeData={treeData}
            />
          )}
        </div>
        
      </div>



      {/* Tree Context Menu */}
      {treeContextMenu && (
        <div 
          className="fixed z-[9999] bg-[#050505] border border-[#333] shadow-2xl py-2 w-48 font-sans animate-in fade-in zoom-in-95 duration-100"
          style={{ left: treeContextMenu.x, top: treeContextMenu.y }}
          onClick={(e) => e.stopPropagation()}
          onContextMenu={(e) => e.preventDefault()}
        >
          {treeContextMenu.node.type !== 'group' && (
            <>
              <div className="px-4 py-2 text-sm text-neutral-200 hover:bg-[#38bdf8] hover:text-black cursor-pointer flex justify-between transition-colors" onClick={() => { handleCopy(treeContextMenu.node); setTreeContextMenu(null); }}>
                <span>复制</span>
                <span className="text-inherit opacity-70">Ctrl+C</span>
              </div>
              <div className={`px-4 py-2 text-sm flex justify-between transition-colors ${copiedNode ? 'text-neutral-200 hover:bg-[#38bdf8] hover:text-black cursor-pointer' : 'text-neutral-600 cursor-not-allowed'}`} onClick={() => { if (copiedNode) { handlePaste(treeContextMenu.node.id); setTreeContextMenu(null); }}}>
                <span>粘贴</span>
                <span className="text-inherit opacity-70">Ctrl+V</span>
              </div>
            </>
          )}
          <div className="px-4 py-2 text-sm text-neutral-200 hover:bg-[#38bdf8] hover:text-black cursor-pointer flex justify-between transition-colors" onClick={() => { handleDelete(treeContextMenu.node.id); setTreeContextMenu(null); }}>
            <span>删除</span>
            <span className="text-inherit opacity-70">del</span>
          </div>
          <div className="px-4 py-2 text-sm text-neutral-200 hover:bg-[#38bdf8] hover:text-black cursor-pointer transition-colors" onClick={() => { setEditingNodeId(treeContextMenu.node.id); setTreeContextMenu(null); }}>
            重命名
          </div>
          <div className="px-4 py-2 text-sm text-neutral-200 hover:bg-[#38bdf8] hover:text-black cursor-pointer transition-colors" onClick={() => { handleCreateItem(treeContextMenu.node.id, 'panel', '新面板', 'Layout'); setTreeContextMenu(null); }}>
            创建面板
          </div>
          <div className="px-4 py-2 text-sm text-neutral-200 hover:bg-[#38bdf8] hover:text-black cursor-pointer flex justify-between items-center group relative transition-colors">
            <span>新增控件</span>
            <div className="w-1.5 h-1.5 border-t border-r border-current transform rotate-45 opacity-70"></div>
            
            {/* Submenu */}
            <div className="absolute left-full top-0 ml-0.5 bg-[#050505] border border-[#333] shadow-2xl py-2 w-32 hidden group-hover:block animate-in fade-in zoom-in-95 duration-100">
              <div className="px-4 py-2 text-sm text-neutral-200 hover:bg-[#38bdf8] hover:text-black transition-colors" onClick={() => { handleCreateItem(treeContextMenu.node.id, 'component', '文本', 'Type'); setTreeContextMenu(null); }}>
                文本
              </div>
              <div className="px-4 py-2 text-sm text-neutral-200 hover:bg-[#38bdf8] hover:text-black transition-colors" onClick={() => { handleCreateItem(treeContextMenu.node.id, 'component', '图片', 'ImageIcon'); setTreeContextMenu(null); }}>
                图片
              </div>
              <div className="px-4 py-2 text-sm text-neutral-200 hover:bg-[#38bdf8] hover:text-black transition-colors" onClick={() => { handleCreateItem(treeContextMenu.node.id, 'component', '按钮', 'Square'); setTreeContextMenu(null); }}>
                按钮
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Map Alert Modal */}
      {showMapAlert && (
        <div className="fixed inset-0 z-[400] bg-black/50 flex items-center justify-center p-8 animate-in fade-in duration-200">
          <div className="bg-[#f0f0f0] w-80 rounded-xl shadow-2xl flex flex-col items-center justify-center py-6 px-6 relative">
            <div className="w-12 h-12 bg-black rounded-xl flex flex-wrap p-2.5 gap-0.5 justify-center content-center mb-4">
               {/* Simplified Figma-like logo */}
               <div className="w-3 h-3 bg-red-500 rounded-tl-full rounded-bl-full rounded-br-full"></div>
               <div className="w-3 h-3 bg-orange-500 rounded-tr-full rounded-br-full rounded-bl-full"></div>
               <div className="w-3 h-3 bg-purple-500 rounded-tl-full rounded-bl-full rounded-br-full"></div>
               <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
               <div className="w-3 h-3 bg-green-500 rounded-tl-full rounded-bl-full rounded-br-full"></div>
            </div>
            <h2 className="text-black text-sm font-bold mb-6">请先打开地图再操作</h2>
            <div className="w-full flex gap-3">
              <button 
                className="flex-1 bg-white border border-gray-300 text-black text-sm font-bold py-2 rounded-lg hover:bg-gray-50 transition-colors"
                onClick={() => setShowMapAlert(false)}
              >
                取消
              </button>
              <button 
                className="flex-1 bg-[#18a0fb] text-white text-sm font-bold py-2 rounded-lg hover:bg-[#0090ed] transition-colors"
                onClick={() => {
                  setShowMapAlert(false);
                  handleLoadMapFile();
                }}
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preview Window Modal */}
      {showPreviewWindow && (
        <div className="fixed inset-0 z-[300] bg-black/80 flex items-center justify-center p-8 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#0f0f11] w-full h-full max-w-[1920px] max-h-[1080px] rounded-lg shadow-2xl border border-[#333] flex flex-col overflow-hidden relative">
            <div className="h-10 bg-[#000] border-b border-[#2a2a2a] flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-2 text-white">
                <Play size={14} className="fill-white" />
                <span className="text-sm font-bold">UI 预览 (1920x1080)</span>
              </div>
              <button 
                className="text-neutral-400 hover:text-white transition-colors"
                onClick={() => setShowPreviewWindow(false)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 bg-black relative overflow-auto flex items-center justify-center">
               <div 
                  className="relative shrink-0 overflow-hidden" 
                  style={{
                    width: '1920px',
                    height: '1080px',
                    transform: `scale(${Math.min(1, (window.innerWidth - 64) / 1920, (window.innerHeight - 104) / 1080)})`,
                    transformOrigin: 'center center',
                    backgroundColor: noBgImage ? 'transparent' : 'transparent',
                    backgroundImage: !noBgImage && bgImage ? `url(${bgImage})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  {!noBgImage && bgImage && (
                    <div 
                      className="absolute inset-0 bg-black pointer-events-none" 
                      style={{ opacity: 1 - bgOpacity / 100 }} 
                    />
                  )}
                  {/* Render all elements */}
                  {(() => {
                    const renderPreviewNode = (elem: any): React.ReactNode[] => {
                      if (elem.enabled === false) return [];
                      
                      const isVisible = previewVisibility[elem.id] !== undefined ? previewVisibility[elem.id] : (elem.visible !== false);
                      if (!isVisible) return [];
                      
                      let nodes: React.ReactNode[] = [];

                      if (elem.props) {
                        const x = elem.props.x || 0;
                        const y = elem.props.y || 0;
                        const w = elem.props.w || 0;
                        const h = elem.props.h || 0;
                        const rotation = elem.props.rotation || 0;
                        
                        const events: any[] = elem.props.events || [];
                        const handlers: any = {};
                        
                        if (events.length > 0) {
                          events.forEach((ev: any) => {
                            const triggerEvent = (e?: any) => {
                              if (e && e.stopPropagation) e.stopPropagation();
                              ev.actions.forEach((action: any) => {
                                if (action.type === 'show' && action.targetId) {
                                  setPreviewVisibility(prev => ({ ...prev, [action.targetId]: true }));
                                } else if (action.type === 'hide' && action.targetId) {
                                  setPreviewVisibility(prev => ({ ...prev, [action.targetId]: false }));
                                }
                              });
                            };
                            
                            if (ev.trigger === 'click') {
                              handlers.onClick = triggerEvent;
                            } else if (ev.trigger === 'hover') {
                              handlers.onMouseEnter = triggerEvent;
                            } else if (ev.trigger === 'touch_circle' || ev.trigger === 'longpress') {
                              handlers.onPointerDown = triggerEvent;
                            }
                          });
                        }

                        nodes.push(
                          <div 
                            key={elem.id}
                            className={`absolute flex items-center justify-center select-none ${events.length > 0 ? 'cursor-pointer' : ''}`}
                            style={{ 
                              left: x, 
                              top: y, 
                              width: w, 
                              height: h,
                              backgroundColor: elem.componentType === 'button' ? '#4f46e5' : (elem.componentType === 'panel' ? (elem.props.backgroundColor || '#333333') : 'transparent'),
                              borderRadius: elem.props?.borderRadius || '0',
                              transform: `rotate(${rotation}deg) rotateY(${elem.props?.rotationY ?? 0}deg) scale(${elem.props?.scaleX ?? 1}, ${elem.props?.scaleY ?? 1})`,
                              transformOrigin: 'center center',
                              zIndex: elem.props?.maskable === false ? 99999 : undefined
                            }}
                            {...handlers}
                          >
                            {(elem.componentType === 'image' || elem.componentType === 'panel') && (
                              <div 
                                className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden z-0"
                                style={{ backgroundColor: elem.props?.imageColor || 'transparent', borderRadius: 'inherit' }}
                              >
                                {elem.props?.imageUrl && (
                                  <ImageWithFallback 
                                    src={elem.props.imageUrl} 
                                    alt={elem.title} 
                                    className="w-full h-full object-cover" 
                                    style={elem.props?.imageColor ? { mixBlendMode: 'multiply' } : {}}
                                  />
                                )}
                              </div>
                            )}
                            {elem.componentType === 'text' && (
                              <span 
                                className="text-white text-sm font-medium tracking-widest flex w-full h-full z-10 relative"
                                style={{
                                  fontFamily: elem.props?.fontFamily === '黑体' ? '"SimHei", sans-serif' : (elem.props?.fontFamily === '宋体' ? '"SimSun", serif' : '"Microsoft YaHei", "微软雅黑", sans-serif'),
                                  fontWeight: elem.props?.fontWeight || 'normal',
                                  fontStyle: elem.props?.fontStyle === 'italic' ? 'oblique' : 'normal',
                                  textDecoration: elem.props?.textDecoration || 'none',
                                  fontSize: `${elem.props?.fontSize ?? 14}px`,
                                  lineHeight: elem.props?.lineHeight ? `${elem.props.lineHeight}px` : 'normal',
                                  color: elem.props?.fontColor || '#ffffff',
                                  justifyContent: elem.props?.textAlign === 'center' ? 'center' : (elem.props?.textAlign === 'right' ? 'flex-end' : 'flex-start'),
                                  alignItems: elem.props?.verticalAlign === 'middle' ? 'center' : (elem.props?.verticalAlign === 'bottom' ? 'flex-end' : 'flex-start'),
                                  textAlign: elem.props?.textAlign || 'left',
                                  overflowX: elem.props?.overflowX === '截断' ? 'hidden' : (elem.props?.overflowX === '溢出' ? 'visible' : 'auto'),
                                  overflowY: elem.props?.overflowY === '截断' ? 'hidden' : 'visible',
                                  whiteSpace: elem.props?.overflowX === '溢出' || elem.props?.overflowX === '截断' ? 'pre' : 'pre-wrap',
                                }}
                              >
                                {elem.props?.text}
                              </span>
                            )}
                            {elem.componentType === 'button' && (
                              <span className="text-white text-sm font-medium z-10 relative">{elem.props?.text}</span>
                            )}
                          </div>
                        );
                      }
                      
                      if (elem.children) {
                        elem.children.forEach((child: any) => {
                          nodes = nodes.concat(renderPreviewNode(child));
                        });
                      }
                      
                      return nodes;
                    };

                    return treeData.flatMap(group => renderPreviewNode(group));
                  })()}
               </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #050505;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #2a2a2a;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3a3a3a;
        }
      `}</style>
    </div>
  );
}
