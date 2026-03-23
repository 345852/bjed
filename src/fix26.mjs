import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

// The replacement above didn't take because maybe start wasn't found uniquely.
let startIndex = content.lastIndexOf(`{activeTab === 'properties' && (`, content.indexOf("请选择一个控件以查看属性"));
let endIndex = content.indexOf(`) : activeElementData.type === 'group' ? (`, startIndex);

if (startIndex !== -1 && endIndex !== -1) {
  let before = content.slice(0, startIndex + `{activeTab === 'properties' && (`.length);
  let after = content.slice(endIndex);
  
  let newStr = `\n            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">\n              \n              {!activeElementData ? (\n                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>\n                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>\n                </div>\n              `;
  
  writeFileSync('App.tsx', before + newStr + after);
}
