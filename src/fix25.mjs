import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

// The output says lines 2162 to 2165. Since arrays are 0-indexed, they are index 2161 to 2164.
// Let's just slice around the "请选择一个控件以查看属性" span.

let start = content.indexOf("{activeTab === 'properties' && (");
let end = content.indexOf(") : activeElementData.type === 'group' ? (");

if (start !== -1 && end !== -1) {
  let p1 = content.slice(0, start + "{activeTab === 'properties' && (".length);
  let p2 = `
            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">
              
              {!activeElementData ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>
                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>
                </div>
              `;
  let p3 = content.slice(end);
  
  writeFileSync('App.tsx', p1 + p2 + p3);
}