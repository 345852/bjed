import fs from 'node:fs';

let content = fs.readFileSync('App.tsx', 'utf8');

// The tricky part might be invisible characters in "性' : null}"
const index = content.indexOf('请选择一个控件以查看属性');

if (index !== -1) {
  // Let's find the `{activeTab === 'properties' && (` part to safely replace
  const startStr = "{activeTab === 'properties' && (";
  const startIndex = content.lastIndexOf(startStr, index);
  
  if (startIndex !== -1) {
    const endStr = `) : activeElementData.type === 'group' ? (`;
    const endIndex = content.indexOf(endStr, index);
    
    if (endIndex !== -1) {
      const before = content.substring(0, startIndex + startStr.length);
      const after = content.substring(endIndex);
      
      const newMiddle = `\n            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">\n              \n              {!activeElementData ? (\n                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>\n                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>\n                </div>\n              `;
      
      fs.writeFileSync('App.tsx', before + newMiddle + after);
      console.log('Fixed using robust substring replace!');
    }
  }
}
