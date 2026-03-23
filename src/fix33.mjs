import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const content = readFileSync('App.tsx', 'utf8');
const lines = content.split('\n');
const startIndex = lines.findIndex(l => l.includes("{activeTab === 'properties' && ("));
const endIndex = lines.findIndex(l => l.includes(") : activeElementData.type === 'group' ? ("));

if (startIndex !== -1 && endIndex !== -1) {
  lines.splice(startIndex + 1, endIndex - startIndex - 1, 
    '            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">',
    '              ',
    '              {!activeElementData ? (',
    '                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>',
    '                  <span style={{ fontSize: \'12px\' }}>请选择一个控件以查看属性</span>',
    '                </div>'
  );
  writeFileSync('App.tsx', lines.join('\n'));
}