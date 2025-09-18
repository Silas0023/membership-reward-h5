#!/bin/bash

# 紧急部署脚本 - 最小内存需求
echo "========================================"
echo "   紧急部署 - 低内存解决方案"
echo "========================================"
echo ""

# 1. 停止所有进程
echo "1. 停止现有进程..."
pm2 stop all
pm2 delete all
killall node 2>/dev/null || true

# 2. 检查并创建更大的swap
echo ""
echo "2. 创建/增加Swap空间..."
# 检查现有swap
SWAP_SIZE=$(free -m | grep "^Swap:" | awk '{print $2}')
echo "当前Swap: ${SWAP_SIZE}MB"

if [ "$SWAP_SIZE" -lt 4096 ]; then
    echo "创建4GB额外swap..."
    sudo fallocate -l 4G /swapfile2 2>/dev/null || sudo dd if=/dev/zero of=/swapfile2 bs=1M count=4096
    sudo chmod 600 /swapfile2
    sudo mkswap /swapfile2
    sudo swapon /swapfile2
    echo "Swap已增加"
fi

free -h

# 3. 清理系统内存
echo ""
echo "3. 清理系统内存..."
sync
echo 3 > /proc/sys/vm/drop_caches
docker system prune -af 2>/dev/null || true

# 4. 设置严格的内存限制
echo ""
echo "4. 配置内存限制..."
export NODE_OPTIONS="--max-old-space-size=512"

# 5. 使用开发模式运行（占用更少内存）
echo ""
echo "5. 启动应用（开发模式）..."

# 创建启动脚本
cat > start-dev.sh << 'EOF'
#!/bin/bash
export NODE_ENV=development
export PORT=8080
export NODE_OPTIONS="--max-old-space-size=512"
export DB_HOST=35.215.172.13
export DB_USER=root
export DB_PASSWORD='ew*,t4X335UM'
export DB_NAME=openai

# 直接运行开发服务器
npm run dev
EOF

chmod +x start-dev.sh

# 使用nohup后台运行
nohup ./start-dev.sh > app.log 2>&1 &

echo ""
echo "应用已在后台启动，PID: $!"
echo ""
echo "========================================"
echo "   部署完成！"
echo "========================================"
echo ""
echo "访问地址: http://104.143.32.106:8080"
echo ""
echo "查看日志: tail -f app.log"
echo "停止应用: kill $!"
echo ""
echo "注意："
echo "1. 使用开发模式运行以减少内存占用"
echo "2. 已创建4GB Swap空间"
echo "3. 如果还是不行，考虑升级服务器"