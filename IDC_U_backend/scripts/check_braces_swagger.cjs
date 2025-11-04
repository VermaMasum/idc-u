const fs = require("fs");
const path = "./swaggerDefinitions.js";
const s = fs.readFileSync(path, "utf8");
let stack = [];
const pairs = { "{": "}", "[": "]", "(": ")" };
for (let i = 0; i < s.length; i++) {
  const ch = s[i];
  if (ch === "{" || ch === "[" || ch === "(") stack.push({ ch, i });
  else if (ch === "}" || ch === "]" || ch === ")") {
    const last = stack.pop();
    if (!last) {
      console.log("Unmatched closing", ch, "at", i);
      process.exit(1);
    }
    if (pairs[last.ch] !== ch) {
      console.log("Mismatched", last.ch, "at", last.i, "vs", ch, "at", i);
      process.exit(1);
    }
  }
}
if (stack.length) console.log("Unmatched openings:", stack.slice(0, 10));
else console.log("All matched");
