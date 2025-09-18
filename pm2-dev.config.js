module.exports = {
  apps: [{
    name: 'membership-h5-dev',
    script: 'npm',
    args: 'run dev',  // 使用开发模式而不是生产模式
    instances: 1,
    exec_mode: 'fork',
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'development',  // 开发环境
      PORT: 8080,
      NODE_OPTIONS: '--max-old-space-size=1536',
      DB_HOST: '35.215.172.13',
      DB_USER: 'root',
      DB_PASSWORD: 'ew*,t4X335UM',
      DB_NAME: 'openai',
      EXTERNAL_API_URL: 'https://23456787.xyz/me/clickPass/ap'
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
};