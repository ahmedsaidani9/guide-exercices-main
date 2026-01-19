// file-ops.js
const fs = require('fs');

// 1. Write to file
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) throw err;
  console.log('File created successfully');

  // 2. Read from file
  fs.readFile('welcome.txt', 'utf-8', (err, data) => {
    if (err) throw err;
    console.log('Data from file:', data);
  });
});
