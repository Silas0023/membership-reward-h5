# 🚀 部署指南 - 会员奖励系统

## 🎯 快速开始

```bash
# 最快速的部署方式
./quick-deploy.sh
```

## 📋 部署前准备

### 1. 系统要求
- Node.js 18+
- npm 或 yarn
- MySQL 数据库（已配置好）
- 服务器（Linux/Ubuntu 推荐）
- 域名：gift.kuailian8.com

### 2. 数据库准备
确保已执行SQL创建表：
```sql
mysql -h 35.215.172.13 -u root -p
# 密码：ew*,t4X335UM

# 执行 create_reward_claim_table.sql 中的SQL
```

### 3. 配置文件
```bash
# 复制环境变量模板
cp .env.production.example .env.production
# 编辑并填写实际值
vim .env.production
```

## 🎯 部署方式

### 方式一：快速部署（推荐）

```bash
# 1. 克隆或上传代码到服务器
git clone [你的仓库地址]
cd membership-reward-h5

# 2. 运行部署脚本
chmod +x deploy.sh
./deploy.sh
```

### 方式二：Docker 部署

```bash
# 1. 安装Docker和Docker Compose
curl -fsSL https://get.docker.com | bash

# 2. 构建并启动
docker-compose up -d

# 3. 查看日志
docker-compose logs -f
```

### 方式三：PM2 部署（使用 ecosystem 配置）

```bash
# 1. 安装PM2
npm install -g pm2

# 2. 安装依赖
npm ci

# 3. 构建项目
npm run build

# 4. 使用ecosystem配置启动（支持集群模式）
pm2 start ecosystem.config.js --env production

# 5. 设置开机自启
pm2 save
pm2 startup
```

### 方式四：直接运行

```bash
# 1. 安装依赖
npm ci

# 2. 构建
npm run build

# 3. 启动
npm start
```

## 🔧 Nginx 配置

使用提供的配置文件：
```bash
# 复制配置文件
sudo cp nginx.conf /etc/nginx/sites-available/gift.kuailian8.com
```

或手动创建 `/etc/nginx/sites-available/gift.kuailian8.com`：

```nginx
server {
    listen 80;
    server_name gift.kuailian8.com;

    # 重定向到HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name gift.kuailian8.com;

    # SSL证书配置
    ssl_certificate /etc/nginx/ssl/gift.kuailian8.com.crt;
    ssl_certificate_key /etc/nginx/ssl/gift.kuailian8.com.key;

    # SSL优化
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # 代理设置
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # 静态文件缓存
    location /_next/static {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```

启用配置：
```bash
ln -s /etc/nginx/sites-available/gift.kuailian8.com /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

## 📊 监控和维护

### PM2 监控
```bash
# 查看状态
pm2 status

# 查看日志
pm2 logs membership-h5

# 重启
pm2 restart membership-h5

# 监控面板
pm2 monit
```

### Docker 监控
```bash
# 查看容器状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 重启服务
docker-compose restart
```

### 数据库维护
```bash
# 查看领取记录
mysql -h 35.215.172.13 -u root -p openai -e "SELECT * FROM vpn_services.reward_claim_records ORDER BY claim_time DESC LIMIT 10;"

# 统计领取数量
mysql -h 35.215.172.13 -u root -p openai -e "SELECT COUNT(*) as total FROM vpn_services.reward_claim_records;"
```

## 🔐 安全建议

1. **使用HTTPS**：配置SSL证书
2. **防火墙设置**：
   ```bash
   ufw allow 22/tcp
   ufw allow 80/tcp
   ufw allow 443/tcp
   ufw enable
   ```

3. **定期备份数据库**：
   ```bash
   mysqldump -h 35.215.172.13 -u root -p vpn_services reward_claim_records > backup_$(date +%Y%m%d).sql
   ```

4. **设置环境变量**：
   - 不要在代码中硬编码密码
   - 使用 `.env.production` 文件
   - 确保 `.env` 文件不被提交到Git

## 🚨 故障排查

### 问题1：数据库连接失败
```bash
# 测试数据库连接
mysql -h 35.215.172.13 -u root -p -e "SELECT 1"
```

### 问题2：端口被占用
```bash
# 查看端口占用
lsof -i :3000

# 结束进程
kill -9 [PID]
```

### 问题3：权限问题
```bash
# 修复文件权限
chmod -R 755 .
chmod 600 .env.production
```

## 📱 测试部署

1. **健康检查**：
   ```bash
   # 检查服务状态
   curl http://localhost:3000/api/health
   ```

2. **访问测试**：
   - 主页：https://gift.kuailian8.com
   - 用户页面：https://gift.kuailian8.com/IGnVIYUk

3. **API测试**：
   ```bash
   # 测试查询API
   curl https://gift.kuailian8.com/api/reward/claim?phone=18525721413
   ```

3. **功能测试**：
   - 检查用户信息显示
   - 测试领取功能
   - 验证防重复机制

## 🔄 更新部署

```bash
# 1. 拉取最新代码
git pull origin main

# 2. 重新构建
npm run build

# 3. 重启服务
pm2 restart membership-h5
# 或
docker-compose down && docker-compose up -d
```

## 📁 项目文件说明

```
├── quick-deploy.sh          # 快速部署脚本
├── deploy.sh               # 标准部署脚本
├── ecosystem.config.js     # PM2 配置文件
├── docker-compose.yml      # Docker Compose 配置
├── Dockerfile             # Docker 镜像配置
├── nginx.conf             # Nginx 配置模板
├── .env.production.example # 环境变量模板
└── create_reward_claim_table.sql # 数据库表结构
```

## 📞 联系支持

遇到问题请检查：
- 健康检查：`curl http://localhost:3000/api/health`
- 服务器日志：`pm2 logs` 或 `docker-compose logs`
- Nginx日志：`/var/log/nginx/error.log`
- 应用日志：检查控制台输出

---
部署成功后，用户可以通过 https://gift.kuailian8.com/[用户密码] 访问页面领取奖励。