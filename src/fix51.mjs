import fs from 'node:fs';

const content = fs.readFileSync('App.tsx', 'utf8');
const searchString = `请选择一个控件以查看属性`;

// Let's print out the exact char codes of this section to figure out why no string manipulation works
const sIdx = content.indexOf(searchString);

if (sIdx !== -1) {
  // get a chunk around it
  const chunk = content.slice(sIdx - 150, sIdx + 50);
  console.log("CHUNK:", JSON.stringify(chunk));
  
  // Actually, we can use regex dotall to grab it based on the surrounding known good structure
  
  const modified = content.replace(/\{activeTab === 'properties' && \([\s\S]*?\) : activeElementData\.type === 'group' \? \(/, 
    `{activeTab === 'properties' && (
            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">
              
              {!activeElementData ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>
                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>
                </div>
              ) : activeElementData.type === 'group' ? (`
  );
  
  fs.writeFileSync('App.tsx', modified);
}