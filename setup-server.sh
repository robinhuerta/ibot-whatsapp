#!/bin/bash
# ============================================
# Script de instalación para LBot WhatsApp
# Servidor: Oracle Cloud (Ubuntu)
# ============================================

set -e

echo "============================================"
echo "  🤖 LBot WhatsApp - Instalación del Servidor"
echo "============================================"
echo ""

# Actualizar sistema
echo "📦 Actualizando el sistema..."
sudo apt update && sudo apt upgrade -y

# Instalar dependencias del sistema
echo "📦 Instalando dependencias del sistema..."
sudo apt install -y curl git ffmpeg build-essential

# Instalar Node.js 20 LTS
echo "📦 Instalando Node.js 20 LTS..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verificar instalaciones
echo ""
echo "✅ Verificando instalaciones:"
echo "   Node.js: $(node -v)"
echo "   npm: $(npm -v)"
echo "   ffmpeg: $(ffmpeg -version 2>&1 | head -1)"
echo "   git: $(git --version)"
echo ""

# Instalar PM2 globalmente
echo "📦 Instalando PM2 (gestor de procesos)..."
sudo npm install -g pm2

# Configurar PM2 para iniciar con el sistema
echo "📦 Configurando PM2 para auto-inicio..."
pm2 startup systemd -u $USER --hp $HOME
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u $USER --hp $HOME

echo ""
echo "============================================"
echo "  ✅ ¡Instalación completada!"
echo "============================================"
echo ""
echo "Ahora sigue estos pasos:"
echo ""
echo "  1. Clona tu repositorio:"
echo "     git clone https://github.com/TU_USUARIO/lbot-whatsapp.git"
echo "     cd lbot-whatsapp"
echo ""
echo "  2. Instala dependencias y compila:"
echo "     npm install --legacy-peer-deps"
echo "     npm run build"
echo ""
echo "  3. Crea la carpeta storage:"
echo "     mkdir -p storage logs"
echo ""
echo "  4. Primera ejecución (para escanear QR):"
echo "     node dist/app.js"
echo "     (Escanea el QR con WhatsApp y espera que se conecte)"
echo "     (Presiona Ctrl+C para detener)"
echo ""
echo "  5. Inicia con PM2 (ejecución permanente):"
echo "     pm2 start ecosystem.config.cjs"
echo "     pm2 save"
echo ""
echo "  6. Comandos útiles:"
echo "     pm2 logs lbot-whatsapp    # Ver logs en tiempo real"
echo "     pm2 restart lbot-whatsapp # Reiniciar bot"
echo "     pm2 stop lbot-whatsapp    # Detener bot"
echo "     pm2 status                # Ver estado"
echo ""
