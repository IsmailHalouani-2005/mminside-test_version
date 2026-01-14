@echo off
echo ============================================
echo      Starting SAE501 Development Env
echo ============================================

echo 1. Launching SSH Tunnel...
echo    (You will need to enter the password: eeL4Eithohningoo3eez)
start "1. SSH Tunnel" cmd /k "ssh -o ServerAliveInterval=60 -L 3308:127.0.0.1:3306 bs5d@23.gremmi.fr"

echo 2. Starting PHP Backend...
start "2. PHP Backend" cmd /k "php -S localhost:8000 backend/router.php"

echo 3. Starting Frontend...
cd mminside
start "3. Next.js Frontend" cmd /k "npm run dev"

echo ============================================
echo           All services started!
echo ============================================
echo Don't forget to check the SSH window for password prompt.
pause
