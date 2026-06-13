#!/usr/bin/env bash
# Claude Code "frontend team" migration installer — Windows PC -> macOS
# Run from inside the unzipped folder:  bash install-on-mac.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST="$HOME/.claude"
TS="$(date +%Y%m%d-%H%M%S)"

echo "==> Claude team migration into: $DEST"
mkdir -p "$DEST"

# --- locate node (hooks need it) ---
NODE="$(command -v node || true)"
if [ -z "$NODE" ]; then
  echo "!! node not found in PATH. Install Node.js first (brew install node), then re-run."
  exit 1
fi
echo "==> Using node: $NODE"

# --- backup files we will overwrite ---
for f in settings.json settings.local.json CLAUDE.md COMPANY-STACK.md FRONTEND-WORKFLOW.md gsd-file-manifest.json package.json; do
  if [ -f "$DEST/$f" ]; then
    cp "$DEST/$f" "$DEST/$f.bak-$TS"
    echo "   backed up $f -> $f.bak-$TS"
  fi
done

# --- copy folders (merge) ---
for d in agents skills hooks get-shit-done; do
  if [ -d "$SCRIPT_DIR/$d" ]; then
    mkdir -p "$DEST/$d"
    cp -R "$SCRIPT_DIR/$d/." "$DEST/$d/"
    echo "   copied $d/"
  fi
done

# --- copy loose files ---
for f in CLAUDE.md COMPANY-STACK.md FRONTEND-WORKFLOW.md gsd-file-manifest.json package.json settings.local.json; do
  [ -f "$SCRIPT_DIR/$f" ] && cp "$SCRIPT_DIR/$f" "$DEST/$f" && echo "   copied $f"
done

# --- settings.json: rewrite Windows paths -> macOS ---
if [ -f "$SCRIPT_DIR/settings.json" ]; then
  sed -e "s|\"C:/Program Files/nodejs/node.exe\"|\"$NODE\"|g" \
      -e "s|C:/Users/User/.claude|$HOME/.claude|g" \
      "$SCRIPT_DIR/settings.json" > "$DEST/settings.json"
  echo "   wrote settings.json (paths rewritten for macOS)"
fi

# --- memory: place under the macOS home "project" dir claude derives from cwd ---
if [ -d "$SCRIPT_DIR/memory" ]; then
  PROJ="$(printf '%s' "$HOME" | sed 's/[^a-zA-Z0-9]/-/g')"
  MEMDEST="$DEST/projects/$PROJ/memory"
  mkdir -p "$MEMDEST"
  cp -R "$SCRIPT_DIR/memory/." "$MEMDEST/"
  echo "   copied memory -> projects/$PROJ/memory/"
fi

# --- make hook scripts executable ---
[ -d "$DEST/hooks" ] && chmod +x "$DEST/hooks/"*.sh 2>/dev/null || true

echo ""
echo "==> Done. Next steps:"
echo "   1) Launch:  claude"
echo "   2) Login:   /login   (credentials were NOT copied)"
echo "   3) Plugins auto-install from settings on first launch."
echo "      If any are missing, run /plugin and install:"
echo "         pordee, context-mode, claude-mem, superpowers,"
echo "         skill-creator, frontend-design, github, vercel, microsoft-docs"
echo "   4) If a hook errors with a path, grep hooks/ for 'C:/Users' and fix."
