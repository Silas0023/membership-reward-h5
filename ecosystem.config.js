module.exports = {
  apps: [{
    name: 'membership-h5',
    script: 'npm',
    args: 'start',
    instances: 2,
    exec_mode: 'cluster',
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 8080,
      DB_HOST: '35.215.172.13',
      DB_USER: 'root',
      DB_PASSWORD: 'ew*,t4X335UM',
      DB_NAME: 'openai'
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true,
    merge_logs: true,
    log_date_format: 'YYYY-MM-DD HH:mm:ss',
    // 健康检查
    min_uptime: '10s',
    max_restarts: 10,
    // 优雅重启
    kill_timeout: 5000,
    wait_ready: true,
    listen_timeout: 3000
  }],

  deploy: {
    production: {
      user: 'root',
      host: 'gift.kuailian8.com',
      ref: 'origin/main',
      repo: 'git@github.com:your-username/membership-reward-h5.git',
      path: '/var/www/membership-h5',
      'pre-deploy': 'git fetch --all',
      'post-deploy': 'npm ci && npm run build && pm2 reload ecosystem.config.js --env production',
      'pre-setup': 'mkdir -p /var/www/membership-h5'
    }
  }
};