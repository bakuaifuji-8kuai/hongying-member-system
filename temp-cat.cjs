const fs = require('fs');
const files = process.argv.slice(2);
files.forEach(f => {
  console.log('\n\n########## FILE: ' + f + ' ##########');
  console.log(fs.readFileSync(f, 'utf8'));
});
