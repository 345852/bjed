import fs from 'node:fs';

const lines = fs.readFileSync('App.tsx', 'utf8').split('\n');
const startLineIdx = lines.findIndex(l => l.includes('activeTab === \'properties\' && ('));
const endLineIdx = lines.findIndex(l => l.includes(') : activeElementData.type === \'group\' ? ('));

if (startLineIdx !== -1 && endLineIdx !== -1) {
  const replacement = [
    `          {activeTab === 'properties' && (`,
    `            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">`,
    `              `,
    `              {!activeElementData ? (`,
    `                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>`,
    `                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>`,
    `                </div>`
  ];
  
  lines.splice(startLineIdx, endLineIdx - startLineIdx, ...replacement);
  fs.writeFileSync('App.tsx', lines.join('\n'));
}