#!/bin/bash

# Script para rodar o Conecta Local no Mac/Linux
# Este script configura as variáveis de ambiente corretamente

echo "========================================"
echo "  CONECTA LOCAL - Setup Mac/Linux"
echo "========================================"
echo ""

# Verificar se pnpm está instalado
if ! command -v pnpm &> /dev/null; then
    echo "[ERRO] pnpm não está instalado!"
    echo "Instale com: npm install -g pnpm"
    exit 1
fi

echo "[OK] pnpm encontrado"
echo ""

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo "[INFO] Instalando dependências..."
    pnpm install
    if [ $? -ne 0 ]; then
        echo "[ERRO] Falha ao instalar dependências"
        exit 1
    fi
    echo "[OK] Dependências instaladas"
    echo ""
fi

# Configurar variáveis de ambiente
export EXPO_PORT=8081
export EXPO_USE_METRO_WORKSPACE_ROOT=1
export NODE_ENV=development

echo "[INFO] Variáveis de ambiente configuradas:"
echo "  - EXPO_PORT=8081"
echo "  - EXPO_USE_METRO_WORKSPACE_ROOT=1"
echo "  - NODE_ENV=development"
echo ""

# Iniciar o servidor
echo "[INFO] Iniciando Expo..."
echo ""
echo "========================================"
echo "Quando o QR code aparecer:"
echo "1. Abra o Expo Go no seu celular"
echo "2. Clique em 'Scan QR code'"
echo "3. Aponte para o QR code"
echo "========================================"
echo ""

pnpm dev:metro
