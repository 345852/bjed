import React, { useState, useRef } from 'react';
import { 
  Plus, 
  ChevronDown, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  X,
  MousePointerClick,
  Code,
  FileCode,
  Upload,
  Download,
  Trash2
} from 'lucide-react';

interface Action {
  id: string;
  type: 'show' | 'hide' | 'function';
  targetId?: string;
  filename?: string;
}

interface InteractionEvent {
  id: string;
  trigger: string;
  actions: Action[];
}

const CustomSelect = ({ value, onChange, options, disabled = false, placeholder }: any) => {
  return (
    <div className="relative flex-1">
      <select 
        className="w-full bg-white text-black text-xs pl-3 pr-8 py-2 rounded-md outline-none border border-transparent appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        value={value}
        onChange={onChange}
        disabled={disabled}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map((opt: any) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-black">
        <ChevronDown size={14} strokeWidth={2.5} />
      </div>
    </div>
  );
};

export const EventPanel = ({ 
  activeElementData, 
  updateNodeProps,
  treeData
}: { 
  activeElementData: any, 
  updateNodeProps: (id: string, props: any) => void,
  treeData: any[]
}) => {

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'add_action' | 'edit_action'>('create');
  const [targetEventId, setTargetEventId] = useState<string | null>(null);
  const [targetActionId, setTargetActionId] = useState<string | null>(null);

  // Form states
  const [trigger, setTrigger] = useState('click');
  const [actionType, setActionType] = useState('');
  const [targetElement, setTargetElement] = useState('');
  const [visibility, setVisibility] = useState<'show' | 'hide'>('show');
  const [effect, setEffect] = useState('左移入');
  const [duration, setDuration] = useState('10毫秒');
  const [delay, setDelay] = useState('10毫秒');
  const [filename, setFilename] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const events: InteractionEvent[] = activeElementData?.props?.events || [];

  const getAllNodes = (nodes: any[]): any[] => {
    let result: any[] = [];
    for (const node of nodes) {
      result.push(node);
      if (node.children) {
        result = result.concat(getAllNodes(node.children));
      }
    }
    return result;
  };

  const allNodes = getAllNodes(treeData);

  const resetForm = () => {
    setTrigger('click');
    setActionType('');
    setTargetElement('');
    setFilename('');
  };

  const handleOpenCreateModal = () => {
    resetForm();
    setModalMode('create');
    setShowModal(true);
  };

  const handleOpenAddActionModal = (eventId: string) => {
    const ev = events.find(e => e.id === eventId);
    if (ev) {
      resetForm();
      setTrigger(ev.trigger);
      setModalMode('add_action');
      setTargetEventId(eventId);
      setShowModal(true);
    }
  };

  const handleOpenEditActionModal = (eventId: string, actionId: string) => {
    const ev = events.find(e => e.id === eventId);
    if (ev) {
      const action = ev.actions.find(a => a.id === actionId);
      if (action) {
        setTrigger(ev.trigger);
        setActionType(action.type);
        setTargetElement(action.targetId || '');
        setFilename(action.filename || '');
        setModalMode('edit_action');
        setTargetEventId(eventId);
        setTargetActionId(actionId);
        setShowModal(true);
      }
    }
  };

  const handleSave = () => {
    if (!actionType) {
      alert("请选择行为");
      return;
    }

    if ((actionType === 'show' || actionType === 'hide') && !targetElement) {
      alert("请选择目标元素");
      return;
    }

    const newAction: Action = {
      id: modalMode === 'edit_action' && targetActionId ? targetActionId : Math.random().toString(36).substr(2, 9),
      type: actionType as any,
    };

    if (actionType === 'show' || actionType === 'hide') {
      newAction.targetId = targetElement;
    } else if (actionType === 'function') {
      newAction.filename = filename || '未命名函数.cs';
    }

    let updatedEvents = [...events];

    // --- Validation logic ---
    const targetEventIndexForValidation = updatedEvents.findIndex(e => e.trigger === trigger);
    if (targetEventIndexForValidation >= 0) {
      const existingActions = updatedEvents[targetEventIndexForValidation].actions;
      if (actionType === 'show' || actionType === 'hide') {
        const otherShowHide = existingActions.find(a => (a.type === 'show' || a.type === 'hide') && a.id !== newAction.id);
        if (otherShowHide) {
          alert("同一触发方式下仅支持【显示/隐藏+调用函数】，不支持多个【显示/隐藏】。");
          return;
        }
      }
    }
    // --- End Validation ---

    if (modalMode === 'create') {
      // Check if event with this trigger already exists
      const existingEventIndex = updatedEvents.findIndex(e => e.trigger === trigger);
      if (existingEventIndex >= 0) {
        updatedEvents[existingEventIndex].actions.push(newAction);
      } else {
        updatedEvents.push({
          id: Math.random().toString(36).substr(2, 9),
          trigger,
          actions: [newAction]
        });
      }
    } else if (modalMode === 'add_action' && targetEventId) {
      const eventIndex = updatedEvents.findIndex(e => e.id === targetEventId);
      if (eventIndex >= 0) {
        updatedEvents[eventIndex].actions.push(newAction);
      }
    } else if (modalMode === 'edit_action' && targetEventId && targetActionId) {
      const eventIndex = updatedEvents.findIndex(e => e.id === targetEventId);
      if (eventIndex >= 0) {
        // Find if trigger changed
        if (updatedEvents[eventIndex].trigger !== trigger) {
          // If trigger changed, we should move this action to the new trigger event
          // Remove from old
          updatedEvents[eventIndex].actions = updatedEvents[eventIndex].actions.filter(a => a.id !== targetActionId);
          
          // Add to new
          const newEventIndex = updatedEvents.findIndex(e => e.trigger === trigger);
          if (newEventIndex >= 0) {
            updatedEvents[newEventIndex].actions.push(newAction);
          } else {
            updatedEvents.push({
              id: Math.random().toString(36).substr(2, 9),
              trigger,
              actions: [newAction]
            });
          }
          
          // Cleanup empty events
          updatedEvents = updatedEvents.filter(e => e.actions.length > 0);
        } else {
          // Update in place
          const actionIndex = updatedEvents[eventIndex].actions.findIndex(a => a.id === targetActionId);
          if (actionIndex >= 0) {
            updatedEvents[eventIndex].actions[actionIndex] = { ...newAction, id: targetActionId }; // preserve action ID
          }
        }
      }
    }

    updateNodeProps(activeElementData.id, { events: updatedEvents });
    setShowModal(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFilename(e.target.files[0].name);
    }
  };

  const handleDownloadTemplate = () => {
    const content = `using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class NewBehaviourScript : MonoBehaviour
{
    // Start is called before the first frame update
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        
    }
}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'NewBehaviourScript.cs';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteEvent = (eventId: string) => {
    const updatedEvents = events.filter(e => e.id !== eventId);
    updateNodeProps(activeElementData.id, { events: updatedEvents });
  };

  const handleDeleteAction = (eventId: string, actionId: string) => {
    const updatedEvents = events.map(e => {
      if (e.id === eventId) {
        return { ...e, actions: e.actions.filter(a => a.id !== actionId) };
      }
      return e;
    }).filter(e => e.actions.length > 0);
    updateNodeProps(activeElementData.id, { events: updatedEvents });
  };

  if (!activeElementData || activeElementData.type === 'group') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-neutral-600 text-xs p-6 bg-[#000000]">
        <button 
          className="w-full py-2 bg-[#cccccc] text-[#666666] font-medium rounded mb-8 cursor-not-allowed"
          disabled
        >
          新建交互
        </button>
        <MousePointerClick size={64} className="text-white mb-4 opacity-80" strokeWidth={1} />
        <span className="text-neutral-400 font-medium">选择系统树上的控件新增交互</span>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col relative h-full bg-[#000000]">
      <div className="p-3">
        <button 
          className="w-full py-2 bg-[#1ea0ff] hover:bg-[#38bdf8] text-white text-sm font-bold rounded transition-colors"
          onClick={handleOpenCreateModal}
        >
          新建交互
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-10">
        {events.map((ev, idx) => (
          <div key={ev.id} className="bg-[#2a2a2a] rounded-sm mb-3 text-white overflow-hidden text-sm shadow-md">
            <div className="flex items-center justify-between px-3 py-2 border-b border-[#3a3a3a] font-medium group">
              <div className="flex items-center">
                <ChevronDown size={14} className="mr-1 text-neutral-400" />
                <MousePointerClick size={14} className="mr-2" />
                <span>{
                  ev.trigger === 'click' ? '单击' : 
                  ev.trigger === 'hover' ? '悬停' : 
                  ev.trigger === 'touch_circle' ? '手指圆' : 
                  ev.trigger === 'longpress' ? '长按' : ev.trigger
                }</span>
              </div>
              <button 
                className="hidden group-hover:block text-neutral-400 hover:text-[#ef4444] transition-colors"
                onClick={() => handleDeleteEvent(ev.id)}
                title="删除事件"
              >
                <Trash2 size={14} />
              </button>
            </div>
            <div className="flex flex-col py-2">
              {ev.actions.map(action => {
                let actionTypeStr = '';
                let targetName = '未知元素';
                let isFunction = false;
                
                if (action.type === 'show' || action.type === 'hide') {
                  if (action.targetId) {
                    const node = allNodes.find(n => n.id === action.targetId);
                    if (node) targetName = node.title;
                  }
                  actionTypeStr = action.type === 'show' ? '显示' : '隐藏';
                } else {
                  isFunction = true;
                  actionTypeStr = '调取函数';
                  targetName = action.filename || '';
                }

                return (
                  <div key={action.id} className="flex items-center justify-between px-4 py-1.5 hover:bg-[#333] transition-colors group">
                    <div className="flex items-center text-xs">
                      {action.type === 'show' ? (
                        <Eye size={12} className="mr-2 text-neutral-400" />
                      ) : action.type === 'hide' ? (
                        <EyeOff size={12} className="mr-2 text-neutral-400" />
                      ) : (
                        <span className="mr-2 text-neutral-400 font-mono text-[10px] border border-neutral-500 px-0.5 rounded leading-none">[x]</span>
                      )}
                      <span>{actionTypeStr}</span>
                      <span 
                        className="ml-1 text-[#38bdf8] cursor-pointer hover:underline"
                        onClick={() => handleOpenEditActionModal(ev.id, action.id)}
                      >
                        {targetName}
                      </span>
                    </div>
                    <button 
                      className="hidden group-hover:block text-neutral-400 hover:text-[#ef4444] transition-colors"
                      onClick={() => handleDeleteAction(ev.id, action.id)}
                      title="删除行为"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                );
              })}
              
              <div 
                className="flex items-center px-8 py-1.5 mt-1 text-[#0ea5e9] hover:bg-[#333] cursor-pointer transition-colors text-xs"
                onClick={() => handleOpenAddActionModal(ev.id)}
              >
                <div className="w-3 h-3 border-l border-b border-[#0ea5e9] mr-2 -mt-1 opacity-70"></div>
                <Plus size={12} className="mr-1" />
                <span>添加交互</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interaction Setting Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center">
          <div className="bg-[#333333] w-[360px] rounded-sm shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-[#444]">
              <h3 className="text-white font-medium">交互设置</h3>
              <button onClick={() => setShowModal(false)} className="text-neutral-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-5 flex flex-col gap-4">
              <div className="flex items-center">
                <span className="w-20 text-xs text-white">触发方式</span>
                <CustomSelect 
                  value={trigger}
                  onChange={(e: any) => setTrigger(e.target.value)}
                  disabled={modalMode === 'add_action'}
                  options={[
                    { value: 'click', label: '单击鼠标时' },
                    { value: 'hover', label: '鼠标滑过时' },
                    { value: 'touch_circle', label: '手指圆' },
                    { value: 'longpress', label: '手指长按' }
                  ]}
                />
              </div>

              <div className="flex items-center">
                <span className="w-20 text-xs text-white">行为</span>
                <CustomSelect 
                  value={actionType}
                  onChange={(e: any) => setActionType(e.target.value)}
                  placeholder="请选择"
                  options={[
                    { value: 'show', label: '显示元素' },
                    { value: 'hide', label: '隐藏元素' },
                    { value: 'function', label: '调取函数' }
                  ]}
                />
              </div>

              {(actionType === 'show' || actionType === 'hide') && (
                <div className="flex items-center">
                  <span className="w-20 text-xs text-white">目标元素</span>
                  <CustomSelect 
                    value={targetElement}
                    onChange={(e: any) => setTargetElement(e.target.value)}
                    placeholder="请选择目标"
                    options={allNodes.map(node => ({ value: node.id, label: node.title }))}
                  />
                </div>
              )}

              {actionType === 'function' && (
                <div className="border-t border-[#555] my-2 pt-4 flex flex-col gap-4">
                  <div className="flex items-start">
                    <span className="w-20 text-xs text-white mt-2">目标变量</span>
                    <div className="flex-1 flex flex-col gap-3">
                      <button 
                        className="bg-[#5b89f7] hover:bg-[#4a7df0] text-white text-xs py-1.5 rounded-sm w-full transition-colors"
                        onClick={handleDownloadTemplate}
                      >
                        函数模版
                      </button>
                      
                      <div className="flex flex-col items-center w-full">
                        {!filename ? (
                          <button 
                            className="bg-[#5b89f7] hover:bg-[#4a7df0] text-white text-xs py-1.5 rounded-sm w-full transition-colors relative overflow-hidden"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            上传函数文件
                          </button>
                        ) : (
                          <div className="text-white text-sm text-center flex items-center justify-center gap-2 mt-1">
                            <span>{filename}</span>
                            <button 
                              onClick={() => setFilename('')}
                              className="text-neutral-400 hover:text-white transition-colors"
                              title="移除文件"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        )}
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          className="hidden" 
                          accept=".cs,.xsl,.txt,.js,.ts"
                          onChange={handleFileUpload}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            <div className="p-5 flex justify-center gap-4 border-t border-[#444] mt-2">
              <button 
                className="bg-[#5b89f7] hover:bg-[#4a7df0] text-white text-sm font-medium py-2 w-24 rounded-md transition-colors"
                onClick={handleSave}
              >
                确定
              </button>
              <button 
                className="bg-[#e5e7eb] hover:bg-[#d4d4d8] text-gray-800 text-sm font-medium py-2 w-24 rounded-md transition-colors"
                onClick={() => setShowModal(false)}
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
