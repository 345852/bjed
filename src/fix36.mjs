import fs from 'node:fs';

const fileContent = fs.readFileSync('App.tsx', 'utf8');

// There is a weird bug that we've repeatedly failed to string replace.
// Let's just create a completely new file for App.tsx replacing only the problematic section using extremely robust substring mapping.

const startMarker = `          {/* Properties Content */}`;
const endMarker = `) : activeElementData.type === 'group' ? (`;

const startIdx = fileContent.indexOf(startMarker);
const endIdx = fileContent.indexOf(endMarker, startIdx);

if (startIdx !== -1 && endIdx !== -1) {
  const newPart = `          {/* Properties Content */}
          {activeTab === 'properties' && (
            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">
              
              {!activeElementData ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>
                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>
                </div>
              `;
              
  const newContent = fileContent.substring(0, startIdx) + newPart + fileContent.substring(endIdx);
  fs.writeFileSync('App.tsx', newContent);
  console.log("Success string replacement with substring");
}