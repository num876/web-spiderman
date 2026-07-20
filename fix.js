const fs = require('fs');
const path = require('path');

function replaceBackslashes(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !fullPath.includes('node_modules') && !fullPath.includes('.next')) {
      replaceBackslashes(fullPath);
    } else if (stat.isFile() && (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts'))) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('\\`')) {
        console.log('Fixing:', fullPath);
        fs.writeFileSync(fullPath, content.replace(/\\`/g, '`'), 'utf8');
      }
    }
  }
}

replaceBackslashes('.');
console.log('Done.');
