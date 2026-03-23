import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

// The file contents from `read` output confirm it is exactly on lines 2163 to 2165.
let lines = content.split('\n');

// Try a different approach. Let's find the exact line that says `                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>`
const targetIndex = lines.findIndex(l => l.includes('请选择一个控件以查看属性'));

if (targetIndex !== -1) {
  // We want to replace everything from the beginning of the `{!activeElementData ? (` block
  // The first `{!activeElementData ? (` is at `targetIndex - 5`
  
  // Actually, wait, let's just rewrite the whole section between `{activeTab === 'properties' && (` and `) : activeElementData.type === 'group' ? (`
  
  const startStr = "{activeTab === 'properties' && (";
  const startIdx = lines.findIndex(l => l.includes(startStr));
  const endIdx = lines.findIndex(l => l.includes(") : activeElementData.type === 'group' ? ("));
  
  if (startIdx !== -1 && endIdx !== -1) {
    const newLines = lines.slice(0, startIdx + 1);
    
    newLines.push(`            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">`);
    newLines.push(`              `);
    newLines.push(`              {!activeElementData ? (`);
    newLines.push(`                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>`);
    newLines.push(`                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>`);
    newLines.push(`                </div>`);
    
    newLines.push(...lines.slice(endIdx));
    
    writeFileSync('App.tsx', newLines.join('\n'));
    console.log('Fixed by completely replacing the chunk!');
  } else {
    console.log('Could not find start or end index', startIdx, endIdx);
  }
} else {
  console.log('Could not find target index');
}