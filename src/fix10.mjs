import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

const startStr = "{activeTab === 'properties' && (";
const startIndex = content.indexOf(startStr);
const endStr = ") : activeElementData.type === 'group' ? (";
const endIndex = content.indexOf(endStr, startIndex);

if (startIndex !== -1 && endIndex !== -1) {
  const before = content.substring(0, startIndex + startStr.length);
  const after = content.substring(endIndex);
  
  const newMiddle = `
            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">
              
              {!activeElementData ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>
                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>
                </div>
              `;
              
  writeFileSync('App.tsx', before + newMiddle + after);
  console.log('Fixed syntax error!');
}
