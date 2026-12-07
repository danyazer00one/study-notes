@echo off
rem Publish study-hub to GitHub Pages (git only inside this folder)
cd /d "%~dp0"
git add .
git commit -m "Update study notes"
git push
pause
