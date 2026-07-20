const fs = require('fs');
const path = require('path');

function replaceEscapes(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !fullPath.includes('node_modules') && !fullPath.includes('.next')) {
      replaceEscapes(fullPath);
    } else if (stat.isFile() && (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts'))) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;
      if (content.includes('\\`')) {
        content = content.replace(/\\`/g, '`');
        changed = true;
      }
      if (content.includes('\\${')) {
        content = content.replace(/\\\${/g, '${');
        changed = true;
      }
      if (changed) {
        console.log('Fixing escapes in:', fullPath);
        fs.writeFileSync(fullPath, content, 'utf8');
      }
    }
  }
}

replaceEscapes('.');
console.log('Done.');
