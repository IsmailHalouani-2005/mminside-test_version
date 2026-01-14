@echo off
echo ============================================
echo      Starting SAE501 Development Env
echo ============================================

:: Check if Windows Terminal is available
where wt >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Windows Terminal detected. Launching in tabs...
    :: -w 0 targets the current window if possible, or creates a new one
    :: We use ; to separate tabs in wt arguments.
    start "" wt -w 0 ^
        new-tab --title "SSH Tunnel" -d "%~dp0." ssh -o ServerAliveInterval=60 -L 3308:127.0.0.1:3306 bs5d@23.gremmi.fr ; ^
        new-tab --title "PHP Backend" -d "%~dp0." cmd /k "php -S localhost:8000 backend/router.php" ; ^
        new-tab --title "Frontend" -d "%~dp0mminside" cmd /k "npm run dev"
    
    echo ============================================
    echo      All services started in Windows Terminal!
    echo ============================================
) else (
    echo Windows Terminal not found. Launching in separate windows...
    
    echo 1. Launching SSH Tunnel...
    start "1. SSH Tunnel" cmd /k "ssh -o ServerAliveInterval=60 -L 3308:127.0.0.1:3306 bs5d@23.gremmi.fr"

    echo 2. Starting PHP Backend...
    start "2. PHP Backend" cmd /k "php -S localhost:8000 backend/router.php"

    echo 3. Starting Frontend...
    cd mminside
    start "3. Next.js Frontend" cmd /k "npm run dev"
    
    echo ============================================
    echo           All services started!
    echo ============================================
)
pause