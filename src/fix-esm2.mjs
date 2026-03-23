import fs from 'fs';

const oldStr = `              {!activeElementData ? (
                {/*性' : null}
                */}
              {!activeElementData ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>
                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>
                </div>`;

const newStr = `              {!activeElementData ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>
                  <span style={{ fontSize: '12px' }}>请选择一个控件以查看属性</span>
                </div>`;

const content = fs.readFileSync('App.tsx', 'utf8');
fs.writeFileSync('App.tsx', content.replace(oldStr, newStr));
