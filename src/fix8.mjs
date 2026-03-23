import fs from 'node:fs';

let content = fs.readFileSync('App.tsx', 'utf8');

const targetStr = `              {!activeElementData ? (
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

if (content.includes(targetStr)) {
  fs.writeFileSync('App.tsx', content.replace(targetStr, newStr));
  console.log('Fixed exactly!');
} else {
  console.log('Target string not found');
}