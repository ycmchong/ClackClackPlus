const fs = require("node:fs");
process.chdir(__dirname);

const assets = {};
for (const file of fs.readdirSync("assets")) {
  if (file.endsWith(".wav")) {
    assets[file] = fs.readFileSync("assets/" + file, "base64");
  }
}
for (const file of fs.readdirSync("src")) {
  if (file.endsWith(".js")) assets[file] = fs.readFileSync("src/" + file, "base64");
}
const page = fs.readFileSync("template.html", "utf8")
  .replace("__PET_VERSION__", require("./native/tauri.conf.json").version)
  .replace("/*original-style*/", () => fs.readFileSync("src/style.css", "utf8"))
  .replace("/*assets*/", () => JSON.stringify(assets));
fs.writeFileSync("Clack-Clack.html", page);
