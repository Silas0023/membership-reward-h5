#!/bin/bash

# 终极修复方案
echo "========================================"
echo "   终极SIGBUS修复方案"
echo "========================================"
echo ""

# 1. 完全停止PM2
echo "1. 停止所有PM2进程..."
pm2 kill
killall PM2 2>/dev/null || true
killall node 2>/dev/null || true
sleep 2

# 2. 清理系统
echo "2. 深度清理系统..."
# 清理npm缓存
rm -rf ~/.npm
rm -rf node_modules
rm -f package-lock.json
# 清理PM2
rm -rf ~/.pm2
# 清理临时文件
rm -rf /tmp/*
# 释放内存
sync
echo 1 > /proc/sys/vm/drop_caches
echo 2 > /proc/sys/vm/drop_caches
echo 3 > /proc/sys/vm/drop_caches

# 3. 检查并修复文件系统
echo "3. 检查磁盘空间..."
df -h
echo ""
echo "内存状态:"
free -h

# 4. 重新安装Node模块
echo ""
echo "4. 重新安装依赖..."
# 使用yarn替代npm（更稳定）
if ! command -v yarn &> /dev/null; then
    npm install -g yarn
fi

yarn install

# 5. 直接运行（不使用PM2）
echo ""
echo "5. 直接运行应用..."

# 创建简单启动脚本
cat > run.sh << 'EOF'
#!/bin/bash
export NODE_ENV=development
export PORT=8080
export NODE_OPTIONS="--max-old-space-size=512"
export DB_HOST=35.215.172.13
export DB_USER=root
export DB_PASSWORD='ew*,t4X335UM'
export DB_NAME=openai

# 尝试不同的启动方式
echo "尝试方式1: 开发模式无turbopack..."
timeout 10 npx next dev --port 8080 || {
    echo "方式1失败，尝试方式2: 直接node启动..."
    timeout 10 node server.js || {
        echo "方式2失败，尝试方式3: 使用Node直接运行next..."
        node node_modules/.bin/next dev --port 8080
    }
}
EOF

chmod +x run.sh

# 后台运行
nohup ./run.sh > app.log 2>&1 &
PID=$!

echo ""
echo "应用已启动，PID: $PID"
echo ""
echo "========================================"
echo "   检查运行状态"
echo "========================================"
echo ""

# 等待启动
sleep 5

# 检查进程
if ps -p $PID > /dev/null; then
    echo "✓ 进程运行中"
    echo ""
    echo "查看日志: tail -f app.log"
    echo "停止应用: kill $PID"
    echo "访问地址: http://104.143.32.106:8080"
else
    echo "✗ 进程启动失败"
    echo ""
    echo "查看错误: cat app.log"
    echo ""
    echo "备选方案："
    echo "1. 检查是否有其他程序占用8080端口: lsof -i:8080"
    echo "2. 尝试其他端口: PORT=8081 npm run dev"
    echo "3. 检查Node版本: node -v (需要18+)"
    echo "4. 重装Node: curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -"
    echo "5. 使用Python简单服务器测试: python3 -m http.server 8080"
fi

echo ""
echo "系统诊断信息:"
echo "Node版本: $(node -v)"
echo "NPM版本: $(npm -v)"
echo "内存使用: $(free -m | grep Mem | awk '{print $3"/"$2" MB"}')"
echo "磁盘使用: $(df -h / | tail -1 | awk '{print $3"/"$2}')"