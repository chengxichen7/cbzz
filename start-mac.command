#!/bin/bash
# Double-click to preview the store locally on macOS.
# 双击运行：自动安装 Node.js（如缺少）、安装依赖、启动网站并打开浏览器。
cd "$(dirname "$0")" || exit 1

if ! command -v node >/dev/null 2>&1; then
  if command -v brew >/dev/null 2>&1; then
    echo "[1/3] Node.js not found. Installing with Homebrew..."
    brew install node || { echo "Install failed. Get the LTS version from https://nodejs.org"; open https://nodejs.org; read -r -p "Press Enter to close"; exit 1; }
  else
    echo "Node.js is not installed. Opening https://nodejs.org — install the LTS version, then double-click this file again."
    open https://nodejs.org
    read -r -p "Press Enter to close"
    exit 1
  fi
fi

if [ ! -d node_modules ]; then
  echo "[2/3] Installing dependencies, this takes 1-3 minutes..."
  npm install || {
    echo "Retrying with the China mirror registry.npmmirror.com ..."
    npm install --registry=https://registry.npmmirror.com || { echo "Install failed. Copy the error above and send it to Claude."; read -r -p "Press Enter to close"; exit 1; }
  }
fi

echo "[3/3] Starting the store at http://localhost:3000  (press Ctrl+C to stop)"
(sleep 6 && open http://localhost:3000) &
npm run dev
