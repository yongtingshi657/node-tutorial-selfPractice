// const amount = 12;

// if (amount < 10) {
//   console.log("small number");
// } else {
//   console.log("large number");
// }

// console.log(`first node app`);

// GLOBALS
// __dirname = path to the current directory
// __filename = file name
// require = function to use modules
// module = info about current module (file)
// process -=info about env where the program is being executed

// const stop = setInterval(() => {
//   console.log("hello");
// }, 1000);

// console.log("1")
// clearInterval(stop)

// Module - only share minium - every file in node is module
//  when import a module, you actually invole the function

// const names = require('./name')
// require('./utils')

// console.log(names)
// console.log(sayHi)

// sayHi(names.john)

// const os = require('os')
// const user = os.userInfo()
// console.log(user)

// Sync
// const { readFileSync, writeFileSync } = require("fs");
// const first = readFileSync('./content/first.txt','utf-8' )
// const second = readFileSync('./content/second.txt','utf-8' )

// console.log(first, second)

// flag is to append to the existing content
// writeFileSync('./content/result-sync.txt', `Hello World ${first}, ${second}`, {flag:'a'})

// async
// const { readFile, writeFile } = require("fs");

// HTTP
const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Welcome to our home page");
  } else if (req.url === "/about") {
    res.end("about");
  } else {
    res.end(`
        <h1>Ooops</h1>
        `);
  }
});

server.listen(3000);

const _ =require('lodash')

const items = [1, [2,[3,[4]]]]

const newItems = _.flattenDeep(items)

console.log(newItems)