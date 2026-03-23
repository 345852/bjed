const { execSync } = require('child_process');

// Run a perl or sed command to fix the exact string? Wait, I can just use child_process to invoke sed, but I don't know the exact invisible char.
// Let's print out the exact char codes of the offending lines.

const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');
let lines = code.split('\n');

const lineIndex = lines.findIndex(l => l.includes('请选择一个控件以查看属性'));
if (lineIndex > -1) {
    const toRemove = [lineIndex - 3, lineIndex - 4, lineIndex - 5];
    // Remove the lines in descending order to not mess up indices
    lines.splice(lineIndex - 3, 1);
    lines.splice(lineIndex - 4, 1);
    lines.splice(lineIndex - 5, 1);
    
    fs.writeFileSync('App.tsx', lines.join('\n'));
}