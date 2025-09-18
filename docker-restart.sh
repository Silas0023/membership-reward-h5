#!/bin/bash

# Docker容器重启脚本
echo "========================================"
echo "   Docker容器管理 - 会员奖励系统"
echo "========================================"
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

# 1. 查看所有容器（包括停止的）
echo -e "${BLUE}1. 当前容器状态:${NC}"
docker ps -a | grep membership-h5 || echo "没有找到membership-h5容器"
echo ""

# 2. 停止并删除旧容器
echo -e "${BLUE}2. 清理旧容器...${NC}"
docker stop membership-h5 2>/dev/null && echo "已停止旧容器" || echo "没有运行中的容器"
docker rm membership-h5 2>/dev/null && echo "已删除旧容器" || echo "没有需要删除的容器"
echo ""

# 3. 检查镜像
echo -e "${BLUE}3. 检查Docker镜像...${NC}"
if docker images | grep -q membership-h5; then
    echo -e "${GREEN}✓ 镜像存在${NC}"
else
    echo -e "${YELLOW}⚠ 镜像不存在，需要先构建${NC}"
    echo "执行: docker build -f Dockerfile.simple -t membership-h5 ."
    exit 1
fi
echo ""

# 4. 启动新容器
echo -e "${BLUE}4. 启动新容器...${NC}"
docker run -d \
  --name membership-h5 \
  -p 8080:8080 \
  -e NODE_ENV=production \
  -e PORT=8080 \
  -e DB_HOST=35.215.172.13 \
  -e DB_USER=root \
  -e DB_PASSWORD='ew*,t4X335UM' \
  -e DB_NAME=openai \
  -e EXTERNAL_API_URL='https://23456787.xyz/me/clickPass/ap' \
  --restart unless-stopped \
  membership-h5

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ 容器启动成功!${NC}"
else
    echo -e "${RED}✗ 容器启动失败${NC}"
    exit 1
fi
echo ""

# 5. 检查容器状态
echo -e "${BLUE}5. 容器状态:${NC}"
docker ps | grep membership-h5
echo ""

# 6. 显示最近日志
echo -e "${BLUE}6. 容器日志（最近20行）:${NC}"
sleep 2
docker logs --tail 20 membership-h5
echo ""

echo "========================================"
echo -e "${GREEN}✓ 容器重启完成！${NC}"
echo "========================================"
echo ""
echo "访问地址: http://服务器IP:8080"
echo ""
echo "常用命令："
echo "  docker logs -f membership-h5      # 实时查看日志"
echo "  docker restart membership-h5      # 重启容器"
echo "  docker stop membership-h5         # 停止容器"
echo "  docker exec -it membership-h5 sh  # 进入容器"