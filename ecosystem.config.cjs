module.exports = {
  apps: [{
    name: 'lbot-whatsapp',
    script: 'dist/app.js',
    // Reiniciar automáticamente si el proceso se cae
    autorestart: true,
    // Esperar 5 segundos antes de reiniciar
    restart_delay: 5000,
    // Máximo de reinicios en caso de crash loop (10 en 15 min)
    max_restarts: 10,
    min_uptime: '60s',
    // Logs
    error_file: './logs/error.log',
    out_file: './logs/output.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss',
    // Variables de entorno
    env: {
      NODE_ENV: 'production'
    }
  }]
};
