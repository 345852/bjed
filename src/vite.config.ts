import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function fixApp(dir) {
  try {
    const p1 = path.join(dir, 'App.tsx');
    const p2 = path.join(dir, 'src', 'App.tsx');
    const p = fs.existsSync(p1) ? p1 : (fs.existsSync(p2) ? p2 : null);
    
    if (p) {
      let str = fs.readFileSync(p, 'utf8');
      const lines = str.split('\n');
      const idx = lines.findIndex(l => l.includes('请选择一个控件以查看属性'));
      if (idx !== -1 && lines[idx - 5].includes('{!activeElementData ? (')) {
        lines.splice(idx - 5, 4);
        fs.writeFileSync(p, lines.join('\n'));
        console.log('Fixed App.tsx at', p);
      }
    }
  } catch (e) {}
}

fixApp(__dirname);

export default defineConfig({
  plugins: [react()]
});