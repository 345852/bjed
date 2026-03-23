import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

const sIdx = content.indexOf(`{!activeElementData ? (`);
if (sIdx !== -1) {
    let endIdx = content.indexOf(`) : activeElementData.type === 'group' ? (`, sIdx);
    
    if (endIdx !== -1) {
        let newContent = `{!activeElementData ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>
                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>
                </div>
              `;
        
        content = content.substring(0, sIdx) + newContent + content.substring(endIdx);
        writeFileSync('App.tsx', content);
    }
}