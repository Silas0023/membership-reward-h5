#!/bin/bash

# Docker部署脚本
set -e

echo "========================================"
echo "   Docker 部署 - 会员奖励系统"
echo "========================================"
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

# 1. 检查Docker是否安装
echo -e "${BLUE}1. 检查Docker环境...${NC}"
if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW}Docker未安装，正在安装...${NC}"
    curl -fsSL https://get.docker.com | bash
    systemctl start docker
    systemctl enable docker
    echo -e "${GREEN}✓ Docker安装完成${NC}"
else
    echo -e "${GREEN}✓ Docker已安装${NC}"
fi

# 检查docker-compose
if ! command -v docker-compose &> /dev/null; then
    echo -e "${YELLOW}docker-compose未安装，正在安装...${NC}"
    curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    chmod +x /usr/local/bin/docker-compose
    echo -e "${GREEN}✓ docker-compose安装完成${NC}"
else
    echo -e "${GREEN}✓ docker-compose已安装${NC}"
fi

# 2. 停止旧容器
echo ""
echo -e "${BLUE}2. 停止并删除旧容器...${NC}"
docker-compose down 2>/dev/null || true
docker system prune -f

# 3. 构建新镜像
echo ""
echo -e "${BLUE}3. 构建Docker镜像...${NC}"
docker-compose build --no-cache

# 4. 启动容器
echo ""
echo -e "${BLUE}4. 启动Docker容器...${NC}"
docker-compose up -d

# 5. 检查容器状态
echo ""
echo -e "${BLUE}5. 检查容器状态...${NC}"
sleep 3
docker-compose ps

# 6. 查看日志
echo ""
echo -e "${BLUE}6. 容器日志（最近20行）...${NC}"
docker-compose logs --tail=20

echo ""
echo "========================================"
echo -e "${GREEN}✓ Docker部署完成！${NC}"
echo "========================================"
echo ""
echo "访问地址："
echo -e "${BLUE}  http://服务器IP:8080${NC}"
echo -e "${BLUE}  https://gift.kuailian8.com${NC}"
echo ""
echo "常用命令："
echo "  docker-compose ps          - 查看容器状态"
echo "  docker-compose logs -f     - 查看实时日志"
echo "  docker-compose restart     - 重启容器"
echo "  docker-compose down        - 停止容器"
echo "  docker-compose up -d       - 启动容器"
echo ""
echo "健康检查："
echo -e "${YELLOW}  curl http://localhost:8080/api/health${NC}"
echo ""