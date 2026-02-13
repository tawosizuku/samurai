const fs = require('fs');
const content = fs.readFileSync('C:/Users/hiu/.claude/projects/C--git-samurai-html-samurai/20f8b66b-9e16-47d0-95dc-edcb35316f1c/tool-results/mcp-figma-desktop-get_design_context-1770960003833.txt', 'utf-8');
const data = JSON.parse(content);
const text = data.map(d => d.text).join('');

// Search for p-tourBlock_left_txt content
const txtRe = /name="p-tourBlock_left_txt"[^>]*>[^<]*<text[^>]*>([^<]+)/g;
let m;
console.log('--- TOUR BLOCK TEXTS ---');
while ((m = txtRe.exec(text)) !== null) {
  console.log(m[1].trim());
}

// Also search for p-tourBlock_left_ttl
const ttlRe = /name="p-tourBlock_left_ttl"[^>]*>[^<]*<text[^>]*>([^<]+)/g;
console.log('\n--- TOUR BLOCK TITLES ---');
while ((m = ttlRe.exec(text)) !== null) {
  console.log(m[1].trim());
}

// Get all text nodes within a range
console.log('\n--- ALL TEXT IN BLOCK REGIONS ---');
const allTextRe = /<text[^>]*name="([^"]*)"[^>]*y="([^"]*)"[^>]*>([^<]+)/g;
while ((m = allTextRe.exec(text)) !== null) {
  const y = Math.round(parseFloat(m[2]));
  const name = m[1];
  const txt = m[3].trim();
  if (y > 1700 && y < 5300 && txt.length > 0 && txt.length < 200) {
    console.log(`y:${y} [${name}] ${txt}`);
  }
}
