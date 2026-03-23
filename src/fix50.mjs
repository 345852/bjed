import { readFileSync, writeFileSync } from 'fs';

const content = readFileSync('App.tsx', 'utf8');

const replacement = `          {/* Properties Content */}
          {activeTab === 'properties' && (
            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">
              
              {!activeElementData ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>
                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>
                </div>
              ) : activeElementData.type === 'group' ? (`;

const startStr = `          {/* Properties Content */}`;
const endStr = `) : activeElementData.type === 'group' ? (`

let sIdx = content.indexOf(startStr);
let eIdx = content.indexOf(endStr, sIdx);

// Look for the correct section
while (sIdx !== -1 && !content.substring(sIdx, eIdx).includes('请选择一个控件以查看属性')) {
    sIdx = content.indexOf(startStr, sIdx + 1);
    if (sIdx !== -1) {
        eIdx = content.indexOf(endStr, sIdx);
    }
}

if (sIdx !== -1 && eIdx !== -1) {
    const finalContent = content.substring(0, sIdx) + replacement + content.substring(eIdx + endStr.length);
    writeFileSync('App.tsx', finalContent);
}