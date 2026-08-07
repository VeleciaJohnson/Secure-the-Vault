// index.js
// Add JavaScript code here
let code1;
code1 = 7 + 3; // 7 + 3 = 10
let code2 = 120 - 0; // 120 / 3 = 40
let code3 = 40 - 10 % 1; // 10 % 1 = 0, 40 - 1 = 39

let message = "The vault has been secured. The combination is:";
let codeA = code1 + "-" + code2 + "-" + code3;
let codeB = `${code1}-${code2}-${code3}`;

console.log(message);
console.log(codeA);
console.log(codeB);

10-40-39
10-40-39