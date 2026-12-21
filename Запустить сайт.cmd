@echo off
cd /d "%~dp0"
where node >nul 2>nul
if not errorlevel 1 goto run_node
set "NODE_EXE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if exist "%NODE_EXE%" goto run_bundled
echo Node.js not found. Install Node.js 24 and try again.
pause
exit /b 1
:run_node
node server.mjs --open
goto done
:run_bundled
"%NODE_EXE%" server.mjs --open
:done
if errorlevel 1 pause
