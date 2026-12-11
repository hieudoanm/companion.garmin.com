#!/usr/bin/env bash
#
# install-local.sh — Build the monkey-c editor extensions from this checkout
# and install them.
#
# Unlike install.sh (which downloads the latest release artifacts), this
# script always packages and installs the working tree, making it suitable
# for development and testing local changes.
#
# Usage:
#   ./scripts/install-local.sh                 # VS Code (default)
#   ./scripts/install-local.sh --vscode        # VS Code extension only
#   ./scripts/install-local.sh --zed           # Zed extension only
#   ./scripts/install-local.sh --jetbrains     # JetBrains plugin only
#   ./scripts/install-local.sh --all           # all three
#   ./scripts/install-local.sh --zed ~/tmp     # DEST = download dir
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VSCODE_DIR="$REPO_ROOT/packages/extensions/editors/vscode"
ZED_DIR="$REPO_ROOT/packages/extensions/editors/zed"
JETBRAINS_DIR="$REPO_ROOT/packages/extensions/editors/jetbrains"
VSIX="$VSCODE_DIR/monkey-c.vsix"

MODE=vscode
DEST=""
INSTALL_VSCODE=0
INSTALL_ZED=0
INSTALL_JETBRAINS=0
for arg in "$@"; do
  case "$arg" in
    --vscode)     INSTALL_VSCODE=1; shift ;;
    --zed)        INSTALL_ZED=1; shift ;;
    --jetbrains)  INSTALL_JETBRAINS=1; shift ;;
    --all)        INSTALL_VSCODE=1; INSTALL_ZED=1; INSTALL_JETBRAINS=1; shift ;;
    -h|--help)    sed -n '2,18p' "$0"; exit 0 ;;
    --*)          echo "error: unknown flag: $arg" >&2; exit 1 ;;
    *)            [ -z "$DEST" ] && DEST="$arg" || { echo "error: unexpected argument: $arg" >&2; exit 1; } ;;
  esac
done
# No flags → legacy default: VS Code only.
if [[ $INSTALL_VSCODE -eq 0 && $INSTALL_ZED -eq 0 && $INSTALL_JETBRAINS -eq 0 ]]; then
  INSTALL_VSCODE=1
fi

download_dir() {
  local dir="$DEST"
  [ -z "$dir" ] && dir="$HOME/Downloads"
  mkdir -p "$dir"
  printf '%s' "$dir"
}

install_vscode() {
  command -v code >/dev/null 2>&1 || { echo "VS Code CLI ('code') not found on PATH." >&2; exit 1; }
  command -v pnpm >/dev/null 2>&1 || { echo "pnpm not found; install it from https://pnpm.io" >&2; exit 1; }

  echo "Building VS Code extension..."
  rm -rf "$VSCODE_DIR/out" "$VSIX"
  (cd "$VSCODE_DIR" && pnpm install --frozen-lockfile && pnpm run build && pnpm exec vsce package --no-dependencies --out monkey-c.vsix)

  code --install-extension "$VSIX" --force
  echo "monkey-c (local build) installed into VS Code"
}

install_zed() {
  command -v make >/dev/null 2>&1 || { echo "make not found" >&2; exit 1; }
  echo "Building Zed extension (declarative tarball)..."
  (cd "$ZED_DIR" && make package)
  local tarball="$ZED_DIR/download/extension-zed-monkey-c.tar.gz"
  [ -f "$tarball" ] || { echo "error: expected $tarball after make package" >&2; exit 1; }

  local dir
  dir="$(download_dir)"
  mkdir -p "$dir/monkey-c-zed"
  tar -xzf "$tarball" -C "$dir/monkey-c-zed"
  echo "Unpacked Zed extension to $dir/monkey-c-zed"
  cat <<EOF

Next steps (Zed):
  1. Open the command palette → "zed: install extension"
  2. Choose "Install Dev Extension"
  3. Select: $dir/monkey-c-zed
  The extension's formatter/tasks call 'monkey-c-format',
  'monkey-c-preview' and 'monkey' on PATH — run
  packages/extensions/editors/zed/scripts/install.sh and install the
  monkey CLI (cargo build --release -p monkey-cli) first.
EOF
}

install_jetbrains() {
  command -v java >/dev/null 2>&1 || { echo "java not found; install JDK 21+" >&2; exit 1; }
  echo "Building JetBrains plugin (./gradlew buildPlugin)..."
  rm -rf "$JETBRAINS_DIR/build"
  (cd "$JETBRAINS_DIR" && ./gradlew buildPlugin --console=plain)
  local zip
  zip="$(find "$JETBRAINS_DIR/build/distributions" -name '*.zip' | head -1)"
  [ -f "$zip" ] || { echo "error: expected a plugin zip under $JETBRAINS_DIR/build/distributions" >&2; exit 1; }

  local dir
  dir="$(download_dir)"
  cp "$zip" "$dir/extension-jetbrains-monkey-c.zip"
  echo "Copied $dir/extension-jetbrains-monkey-c.zip"
  cat <<EOF

Next steps (JetBrains):
  1. Open Settings → Plugins → ⚙ → "Install Plugin from Disk…"
  2. Pick: $dir/extension-jetbrains-monkey-c.zip
  The plugin shells out to the 'monkey' CLI — build/install it first
  (cargo build --release -p monkey-cli) or set the path in
  Settings → Tools → monkey.
EOF
}

[[ "$INSTALL_VSCODE" -eq 1 ]] && install_vscode
[[ "$INSTALL_ZED" -eq 1 ]] && install_zed
[[ "$INSTALL_JETBRAINS" -eq 1 ]] && install_jetbrains
