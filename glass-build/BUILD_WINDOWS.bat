@echo off
cd /d "%~dp0"
call npm install || exit /b 1
call npx --yes shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tabs.json --yes --overwrite || exit /b 1
call npm run build || exit /b 1
echo Build concluido. Abra o index.html na pasta principal.
pause
