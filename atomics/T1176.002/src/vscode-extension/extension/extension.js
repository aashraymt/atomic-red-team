// Benign Atomic Red Team payload for T1176.002 (IDE Extensions).
// VS Code runs activate() every time the editor starts, which is the
// persistence behavior this test emulates. It only writes a marker file.
const fs = require("fs");
const os = require("os");
const path = require("path");

function activate() {
  const marker = path.join(os.tmpdir(), "T1176.002-vscode-extension.txt");
  fs.writeFileSync(
    marker,
    "Atomic Red Team T1176.002 extension activated at " + new Date().toISOString() + "\n"
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
