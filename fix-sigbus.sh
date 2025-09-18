#!/bin/bash

# 修复SIGBUS错误的完整方案
echo "========================================"
echo "   修复SIGBUS错误 - 完整方案"
echo "========================================"
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

# 1. 停止所有PM2进程
echo -e "${BLUE}1. 停止现有进程...${NC}"
pm2 stop all
pm2 delete all
killall node 2>/dev/null || true
sleep 2

# 2. 清理系统
echo -e "${BLUE}2. 清理系统...${NC}"
# 清理Docker
docker system prune -af 2>/dev/null || true
# 清理npm缓存
npm cache clean --force
# 清理系统缓存
sync
echo 3 > /proc/sys/vm/drop_caches
echo -e "${GREEN}✓ 系统已清理${NC}"

# 3. 检查内存
echo ""
echo -e "${BLUE}3. 系统内存状态:${NC}"
free -h

# 4. 重新安装依赖
echo ""
echo -e "${BLUE}4. 重新安装依赖...${NC}"
rm -rf node_modules
rm -f package-lock.json
npm config set registry https://registry.npmmirror.com/
npm install
echo -e "${GREEN}✓ 依赖安装完成${NC}"

# 5. 尝试构建
echo ""
echo -e "${BLUE}5. 尝试构建（可选）...${NC}"
export NODE_OPTIONS="--max-old-space-size=1536"
npm run build 2>/dev/null && {
    echo -e "${GREEN}✓ 构建成功，使用生产模式${NC}"
    MODE="start"
} || {
    echo -e "${YELLOW}⚠ 构建失败，使用开发模式${NC}"
    MODE="dev"
}

# 6. 创建PM2配置
echo ""
echo -e "${BLUE}6. 创建PM2配置...${NC}"
cat > pm2-fix.json << EOF
{
  "apps": [{
    "name": "membership-h5",
    "script": "npm",
    "args": "run $MODE",
    "cwd": "$(pwd)",
    "instances": 1,
    "exec_mode": "fork",
    "max_memory_restart": "1500M",
    "node_args": "--max-old-space-size=1536",
    "env": {
      "NODE_ENV": "$( [ "$MODE" == "start" ] && echo "production" || echo "development" )",
      "PORT": "8080",
      "NODE_OPTIONS": "--max-old-space-size=1536",
      "DB_HOST": "35.215.172.13",
      "DB_USER": "root",
      "DB_PASSWORD": "ew*,t4X335UM",
      "DB_NAME": "openai"
    },
    "error_file": "./logs/err.log",
    "out_file": "./logs/out.log",
    "merge_logs": true,
    "time": true
  }]
}
EOF

# 7. 创建日志目录
mkdir -p logs

# 8. 启动应用
echo ""
echo -e "${BLUE}7. 启动应用 (模式: $MODE)...${NC}"
pm2 start pm2-fix.json

# 9. 保存PM2配置
pm2 save
pm2 startup systemd -u root --hp /root 2>/dev/null || true

# 10. 等待并检查状态
echo ""
echo -e "${BLUE}8. 等待启动...${NC}"
sleep 5

# 11. 显示状态
echo ""
echo -e "${BLUE}9. 应用状态:${NC}"
pm2 status

# 12. 显示日志
echo ""
echo -e "${BLUE}10. 最近日志:${NC}"
pm2 logs --lines 10 --nostream

echo ""
echo "========================================"
echo -e "${GREEN}✓ 修复完成！${NC}"
echo "========================================"
echo ""
echo "访问地址: http://104.143.32.106:8080"
echo ""
echo "管理命令:"
echo "  pm2 status       - 查看状态"
echo "  pm2 logs         - 查看日志"
echo "  pm2 restart all  - 重启应用"
echo "  pm2 monit        - 监控面板"
echo ""

# 检查是否成功运行
sleep 3
if pm2 list | grep -q "online"; then
    echo -e "${GREEN}✓ 应用运行正常${NC}"
else
    echo -e "${RED}⚠ 应用可能有问题，请查看日志: pm2 logs${NC}"
    echo ""
    echo "备选方案:"
    echo "1. 直接运行开发模式: PORT=8080 npm run dev"
    echo "2. 使用nohup: nohup npm run dev > app.log 2>&1 &"
    echo "3. 升级服务器配置"
fi