@echo off
cd /d "%~dp0"
taskkill /F /IM node.exe >nul 2>nul
if exist "..\..\node.exe" (
    "..\..\node.exe" server.js
) else (
    node server.js
)
pausef
..\..\node.exe server.js