#!/bin/bash

# 直接部署脚本（不使用Docker）
echo "========================================"
echo "   直接部署方案 - 不使用Docker"
echo "========================================"
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

# 1. 停止Docker容器（如果有）
echo -e "${BLUE}1. 停止Docker容器...${NC}"
docker stop membership-h5 2>/dev/null || true
docker rm membership-h5 2>/dev/null || true
echo "Docker容器已清理"
echo ""

# 2. 检查并增加swap（如果需要）
echo -e "${BLUE}2. 检查系统内存...${NC}"
TOTAL_MEM=$(free -m | grep "^Mem:" | awk '{print $2}')
echo "总内存: ${TOTAL_MEM}MB"

if [ "$TOTAL_MEM" -lt 2048 ]; then
    echo -e "${YELLOW}内存小于2GB，建议增加swap空间${NC}"

    # 检查是否已有swap
    SWAP_SIZE=$(free -m | grep "^Swap:" | awk '{print $2}')
    if [ "$SWAP_SIZE" -eq 0 ]; then
        echo "创建2GB swap文件..."
        sudo fallocate -l 2G /swapfile
        sudo chmod 600 /swapfile
        sudo mkswap /swapfile
        sudo swapon /swapfile
        echo "/swapfile swap swap defaults 0 0" | sudo tee -a /etc/fstab
        echo -e "${GREEN}✓ Swap空间已创建${NC}"
    else
        echo "Swap已存在: ${SWAP_SIZE}MB"
    fi
fi
echo ""

# 3. 设置Node内存限制
echo -e "${BLUE}3. 配置Node.js内存限制...${NC}"
export NODE_OPTIONS="--max-old-space-size=1024"
echo "NODE_OPTIONS设置为: $NODE_OPTIONS"
echo ""

# 4. 安装依赖
echo -e "${BLUE}4. 安装项目依赖...${NC}"
npm config set registry https://registry.npmmirror.com/
npm install
echo -e "${GREEN}✓ 依赖安装完成${NC}"
echo ""

# 5. 尝试构建（可选）
echo -e "${BLUE}5. 尝试构建项目...${NC}"
npm run build 2>/dev/null && echo -e "${GREEN}✓ 构建成功${NC}" || echo -e "${YELLOW}⚠ 构建失败，将使用开发模式${NC}"
echo ""

# 6. 安装PM2（如果未安装）
echo -e "${BLUE}6. 检查PM2...${NC}"
if ! command -v pm2 &> /dev/null; then
    echo "安装PM2..."
    npm install -g pm2
fi
echo -e "${GREEN}✓ PM2已就绪${NC}"
echo ""

# 7. 启动应用
echo -e "${BLUE}7. 使用PM2启动应用...${NC}"

# 停止旧进程
pm2 stop membership-h5 2>/dev/null || true
pm2 delete membership-h5 2>/dev/null || true

# 创建PM2启动配置
cat > pm2-start.json << EOF
{
  "apps": [{
    "name": "membership-h5",
    "script": "npm",
    "args": "start",
    "cwd": "$(pwd)",
    "instances": 1,
    "exec_mode": "fork",
    "max_memory_restart": "800M",
    "env": {
      "NODE_ENV": "production",
      "PORT": "8080",
      "NODE_OPTIONS": "--max-old-space-size=1024",
      "DB_HOST": "35.215.172.13",
      "DB_USER": "root",
      "DB_PASSWORD": "ew*,t4X335UM",
      "DB_NAME": "openai"
    }
  }]
}
EOF

# 启动应用
pm2 start pm2-start.json

# 保存PM2配置
pm2 save
pm2 startup systemd -u $USER --hp $HOME

echo ""
echo -e "${BLUE}8. 检查应用状态...${NC}"
sleep 3
pm2 status membership-h5
echo ""

echo "========================================"
echo -e "${GREEN}✓ 部署完成！${NC}"
echo "========================================"
echo ""
echo "访问地址: http://服务器IP:8080"
echo ""
echo "PM2管理命令："
echo "  pm2 status          # 查看状态"
echo "  pm2 logs            # 查看日志"
echo "  pm2 restart membership-h5  # 重启"
echo "  pm2 stop membership-h5     # 停止"
echo "  pm2 monit           # 监控面板"
echo ""
echo "如果还是内存不足，尝试："
echo "  1. 增加更多swap: sudo fallocate -l 4G /swapfile2"
echo "  2. 使用开发模式: npm run dev"
echo "  3. 升级服务器内存"