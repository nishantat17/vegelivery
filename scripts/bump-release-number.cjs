// oxlint-disable typescript/no-require-imports no-console
const fs = require("node:fs");
const path = require("node:path");

const file = path.join(__dirname, "..", "package.json");
const pkg = JSON.parse(fs.readFileSync(file, "utf8"));

pkg.releaseNumber = (Number(pkg.releaseNumber) || 0) + 1;

fs.writeFileSync(file, JSON.stringify(pkg, null, 2) + "\n");
console.log(`releaseNumber -> ${pkg.releaseNumber}`);
