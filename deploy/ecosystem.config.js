// ==============================================================================
// PM2 Ecosystem Configuration for ASIC Tradelink Production VPS
// Usage: pm2 start deploy/ecosystem.config.js --env production
// ==============================================================================

module.exports = {
  apps: [
    {
      name: "asic-tradelink",
      script: ".next/standalone/server.js",
      instances: "max", // Utilize all available CPU cores on VPS
      exec_mode: "cluster",
      watch: false,
      max_memory_restart: "1G",
      env_production: {
        NODE_ENV: "production",
        PORT: 3000,
      },
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
      error_file: "/var/log/pm2/asic-tradelink-error.log",
      out_file: "/var/log/pm2/asic-tradelink-out.log",
      merge_logs: true,
      autorestart: true,
      exp_backoff_restart_delay: 100,
    },
  ],
};
