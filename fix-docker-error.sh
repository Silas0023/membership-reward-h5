#!/bin/bash

echo "========================================"
echo "   修复Docker Bus Error问题"
echo "========================================"
echo ""

# 1. 检查系统内存
echo "1. 检查系统资源..."
free -h
df -h
echo ""

# 2. 重启Docker服务
echo "2. 重启Docker服务..."
systemctl stop docker
sleep 2
systemctl start docker
sleep 3
echo "Docker服务已重启"
echo ""

# 3. 清理Docker资源
echo "3. 清理Docker资源..."
docker system prune -af --volumes
echo ""

# 4. 检查Docker状态
echo "4. 检查Docker状态..."
systemctl status docker | head -20
docker version
echo ""

# 5. 使用docker直接构建（不用docker-compose）
echo "5. 尝试直接使用Docker构建..."
echo "构建镜像..."
docker build -t membership-h5:latest .

echo ""
echo "6. 直接运行容器（不使用docker-compose）..."
# 停止旧容器
docker stop membership-h5 2>/dev/null || true
docker rm membership-h5 2>/dev/null || true

# 启动新容器
docker run -d \
  --name membership-h5 \
  -p 8080:8080 \
  -e NODE_ENV=production \
  -e PORT=8080 \
  -e DB_HOST=35.215.172.13 \
  -e DB_PORT=3306 \
  -e DB_DATABASE=openai \
  -e DB_USER=root \
  -e DB_PASSWORD='ew*,t4X335UM' \
  -e EXTERNAL_API_URL='https://23456787.xyz/me/clickPass/ap' \
  --restart unless-stopped \
  membership-h5:latest

echo ""
echo "7. 检查容器状态..."
docker ps | grep membership-h5
echo ""

echo "========================================"
echo "   修复完成！"
echo "========================================"
echo ""
echo "访问地址: http://服务器IP:8080"
echo ""
echo "查看日志: docker logs membership-h5"
echo "进入容器: docker exec -it membership-h5 sh"
echo "重启容器: docker restart membership-h5"
echo "停止容器: docker stop membership-h5"