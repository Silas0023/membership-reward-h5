#!/bin/bash

# 部署脚本
echo "🚀 开始部署会员奖励系统..."

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 1. 拉取最新代码（如果使用Git）
if [ -d ".git" ]; then
    echo -e "${YELLOW}📥 拉取最新代码...${NC}"
    git pull origin main
fi

# 2. 安装依赖
echo -e "${YELLOW}📦 安装依赖...${NC}"
npm ci

# 3. 构建生产版本
echo -e "${YELLOW}🔨 构建生产版本...${NC}"
npm run build

# 4. 检查是否使用Docker
read -p "是否使用Docker部署? (y/n): " use_docker

if [ "$use_docker" == "y" ]; then
    # Docker部署
    echo -e "${YELLOW}🐳 使用Docker部署...${NC}"

    # 停止旧容器
    docker-compose down

    # 构建新镜像
    docker-compose build --no-cache

    # 启动新容器
    docker-compose up -d

    echo -e "${GREEN}✅ Docker部署完成！${NC}"
    echo "访问: http://你的服务器IP"
else
    # PM2部署
    echo -e "${YELLOW}⚡ 使用PM2部署...${NC}"

    # 检查PM2是否安装
    if ! command -v pm2 &> /dev/null; then
        echo "安装PM2..."
        npm install -g pm2
    fi

    # 停止旧进程
    pm2 stop membership-h5 2>/dev/null || true
    pm2 delete membership-h5 2>/dev/null || true

    # 启动新进程
    PORT=3000 pm2 start npm --name "membership-h5" -- start

    # 保存PM2配置
    pm2 save
    pm2 startup

    echo -e "${GREEN}✅ PM2部署完成！${NC}"
    echo "查看状态: pm2 status"
    echo "查看日志: pm2 logs membership-h5"
fi

echo -e "${GREEN}🎉 部署完成！${NC}"