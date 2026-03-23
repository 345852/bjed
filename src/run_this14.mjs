import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

// The weird character might be making regex fail. Let's just use string methods to cut out the bad part.
const startMarker = '<div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">';
const endMarker = '              {!activeElementData ? (\n                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>\n                  <span style={{ fontSize: \'12px\' }}>请选择一个控件以查看属性</span>';

if (content.includes(startMarker) && content.includes(endMarker)) {
  const startIdx = content.indexOf(startMarker) + startMarker.length;
  const endIdx = content.indexOf(endMarker);
  
  const before = content.substring(0, startIdx);
  const after = content.substring(endIdx);
  
  writeFileSync('App.tsx', before + '\n              \n' + after);
}
