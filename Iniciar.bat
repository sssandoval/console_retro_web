@echo off
cd /d "%~dp0"
where py >nul 2>nul && (py serve.py & goto :fim)
where python >nul 2>nul && (python serve.py & goto :fim)
echo Python nao encontrado. Instale em python.org (marque "Add to PATH") e abra de novo.
pause
:fim
