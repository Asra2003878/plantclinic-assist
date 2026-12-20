/* Tiny test helper shared by the test files. */
let passed = 0, failed = 0;
function check(name, ok) {
  if (ok) { passed++; console.log("PASS  " + name); }
  else { failed++; console.log("FAIL  " + name); }
}
function finish() {
  console.log("\n" + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
}
module.exports = { check, finish };
