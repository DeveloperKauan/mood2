@echo off
cd /d "%~dp0"
node fetch-upstream.mjs || exit /b 1
call npm install --no-audit --no-fund || exit /b 1
call npm run build || exit /b 1
echo Build concluido. Abra o index.html na pasta principal.
pause
