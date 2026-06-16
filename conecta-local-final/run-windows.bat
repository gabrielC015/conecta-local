@echo off
REM Script para rodar o Conecta Local no Windows
REM Este script configura as variáveis de ambiente corretamente

echo ========================================
echo   CONECTA LOCAL - Setup Windows
echo ========================================
echo.

REM Verificar se pnpm está instalado
where pnpm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERRO] pnpm não está instalado!
    echo Instale com: npm install -g pnpm
    pause
    exit /b 1
)

echo [OK] pnpm encontrado
echo.

REM Verificar se node_modules existe
if not exist "node_modules" (
    echo [INFO] Instalando dependências...
    call pnpm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERRO] Falha ao instalar dependências
        pause
        exit /b 1
    )
    echo [OK] Dependências instaladas
    echo.
)

REM Configurar variáveis de ambiente
set EXPO_PORT=8081
set EXPO_USE_METRO_WORKSPACE_ROOT=1
set NODE_ENV=development

echo [INFO] Variáveis de ambiente configuradas:
echo   - EXPO_PORT=8081
echo   - EXPO_USE_METRO_WORKSPACE_ROOT=1
echo   - NODE_ENV=development
echo.

REM Iniciar o servidor
echo [INFO] Iniciando Expo...
echo.
echo ========================================
echo Quando o QR code aparecer:
echo 1. Abra o Expo Go no seu celular
echo 2. Clique em "Scan QR code"
echo 3. Aponte para o QR code
echo ========================================
echo.

call pnpm dev:metro

pause
