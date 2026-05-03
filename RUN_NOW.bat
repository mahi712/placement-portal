@echo off
cd /d "C:\Users\MAHESH M SALAVADAGI\Desktop\placement-portal"
echo 🚀 Installing dependencies...
npm install
echo ✅ Starting server...
start /b npm start
timeout /t 3 /nobreak >nul
echo 🌐 Opening website...
start chrome "http://localhost:3000"
echo 🎯 Placement Portal ready! Press any key to close.
pause >nul
