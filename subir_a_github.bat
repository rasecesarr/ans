@echo off
echo ========================================
echo SUBIENDO ANS SURF A GITHUB...
echo ========================================
git remote add origin https://github.com/rasecesarr/ans 2>nul
git remote set-url origin https://github.com/rasecesarr/ans
git add .
git commit -m "Final CNS Surf Portal: CMS Admin, Rich-Text (Word Mode) y Firebase Deployment"
git branch -M main
echo Enviando a la nube...
git push -u origin main
echo ========================================
echo PROCESO COMPLETADO
echo ========================================
pause
