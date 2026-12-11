const fs = require('fs');
const path = require('path');

const list = JSON.parse(fs.readFileSync('help-output/doc-ids-full.json', 'utf8'));
const docsDir = 'help-output/docs';
const existingFiles = new Set(fs.readdirSync(docsDir).map(f => f.replace('.json', '')));

const todo = list.filter(item => {
  const hasFile = existingFiles.has(item.id);
  return !hasFile && item.fromBrowser;
});

// Write todo list as JSON for browser agent to consume
fs.writeFileSync('help-output/todo-ids.json', JSON.stringify(todo, null, 2));
console.log('Todo list written:', todo.length, 'items');
console.log('IDs to extract:');
todo.forEach(t => console.log(' ', t.id, '-', t.title));
