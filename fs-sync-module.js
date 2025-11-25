// Sync
const { readFileSync, writeFileSync } = require("fs");
console.log('start')
const first = readFileSync('./content/first.txt','utf-8' )
const second = readFileSync('./content/second.txt','utf-8' )

console.log(first, second)

// flag is to append to the existing content
writeFileSync('./content/result-sync.txt', `Hello World ${first}, ${second}`, {flag:'a'})

console.log('done')
console.log('new')