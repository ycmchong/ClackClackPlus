// Reuse the offline renderer and the v6 message contract.
const fs = require("node:fs");
const path = require("node:path");
process.chdir(path.join(__dirname, ".."));
require("../build.cjs");
const read = file => fs.readFileSync(file, "utf8");
const html = read("Clack-Clack.html");
const glue = read("desktop/desktop.js").replace("window.chrome.webview", "window.petHost");
const bridge = read("native/bridge.js");
fs.mkdirSync("native/ui", {recursive:true});
fs.writeFileSync("native/ui/index.html", html
  .replace('<script type="module">', () => "<script>"+bridge+"</script>\n<script type=\"module\">")
  .replace("const desktop = window.chrome?.webview;", "const desktop = window.petHost;")
  .replace("</html>", () => "<script type='module'>"+glue+"</script></html>"));
