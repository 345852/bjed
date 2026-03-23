import fs from 'node:fs';

const content = fs.readFileSync('App.tsx', 'utf8');

// I am just going to regex map the entire Properties Content segment

const s = content.indexOf('{/* Properties Content */}');
const e = content.indexOf('{/* 1. Basic Properties */}');

if (s !== -1 && e !== -1) {
    const start = content.slice(0, s);
    const end = content.slice(e);
    
    const mid = `{/* Properties Content */}
          {activeTab === 'properties' && (
            <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">
              
              {!activeElementData ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>
                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>
                </div>
              ) : activeElementData.type === 'group' ? (
                <>
                  <PropertySection 
                    title="基础属性" 
                    hasCheckbox={true} 
                    checked={activeElementData.enabled !== false} 
                    onCheckedChange={(c) => updateNodeData(activeElementData.id, { enabled: c })}
                  >
                    <FormRow label="控件类型">
                      <WhiteInput value="panel" readOnly />
                    </FormRow>
                    <FormRow label="控件名称">
                      <ComponentNameInput 
                        initialName={activeElementData.title}
                        nodeId={activeElementData.id}
                        onSubmit={handleRenameSubmit}
                      />
                    </FormRow>
                  </PropertySection>
                </>
              ) : (
                <>
                  `;
                  
    fs.writeFileSync('App.tsx', start + mid + end);
}