@echo off
chcp 65001 >nul 2>&1
title 个税计算器 - Dev Server
echo.
echo  ========================================
echo   个税计算器 - 启动开发服务器
echo  ========================================
echo.
echo  启动中... 浏览器将自动打开 http://localhost:3000
echo  按 Ctrl+C 停止服务器
echo.

cd /d "%~dp0"

:: 检查 node_modules 是否存在
if not exist "node_modules\" (
    echo  [!] 检测到缺少依赖，正在安装...
    call npm install
    echo.
)

:: 启动 dev server 并自动打开浏览器
start http://localhost:3000
call npm run dev
