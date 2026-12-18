const { spawnSync } = require("node:child_process");
const path = require("node:path");
const tests = ["sleep-state-smoke","sleep-smoke","tail-smoke","gaze-smoke",
  "cache-smoke","duo-smoke","life-smoke","social-smoke","audio-smoke",
  "expression-smoke","handover-smoke","smoke"];
for (const name of tests) {
  console.log("Running",name);
  const run = spawnSync(process.execPath,[path.join(__dirname,name+".cjs")],{stdio:"inherit"});
  if (run.error) throw run.error;
  if (run.status !== 0) process.exit(run.status || 1);
}
console.log(tests.length,"browser suites passed");
