#!/bin/bash

# 快速部署脚本 - 会员奖励系统
# Usage: ./quick-deploy.sh

set -e  # Exit on error

echo "========================================"
echo "   快连小火箭会员奖励系统 - 快速部署"
echo "========================================"
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 检查必要命令
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo -e "${RED}✗ $1 未安装${NC}"
        return 1
    else
        echo -e "${GREEN}✓ $1 已安装${NC}"
        return 0
    fi
}

echo -e "${BLUE}1. 检查系统环境...${NC}"
echo "------------------------"
check_command node
check_command npm
check_command git

# 检查Node版本
NODE_VERSION=$(node -v | cut -d 'v' -f 2 | cut -d '.' -f 1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}✗ Node.js 版本过低，需要 v18 或更高版本${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}2. 配置npm镜像源...${NC}"
echo "------------------------"
# 设置npm镜像源为淘宝镜像
npm config set registry https://registry.npmmirror.com/
echo -e "${GREEN}✓ 已切换到淘宝npm镜像源${NC}"

# 设置超时时间
npm config set timeout 60000
npm config set fetch-timeout 60000
npm config set fetch-retry-mintimeout 20000
npm config set fetch-retry-maxtimeout 120000
echo -e "${GREEN}✓ 已配置npm超时设置${NC}"

echo ""
echo -e "${BLUE}3. 安装项目依赖...${NC}"
echo "------------------------"
# 使用npm install而不是npm ci，对网络问题更宽容
npm install --loglevel verbose || {
    echo -e "${YELLOW}⚠ 首次安装失败，正在重试...${NC}"
    # 清理缓存后重试
    npm cache clean --force
    npm install --loglevel verbose
}

echo ""
echo -e "${BLUE}4. 创建数据库表...${NC}"
echo "------------------------"
echo "正在连接数据库并创建表..."
mysql -h 35.215.172.13 -u root -p'ew*,t4X335UM' < create_reward_claim_table.sql 2>/dev/null || {
    echo -e "${YELLOW}⚠ 数据库表可能已存在或连接失败${NC}"
    echo "请手动检查数据库表是否创建成功"
}

echo ""
echo -e "${BLUE}5. 构建生产版本...${NC}"
echo "------------------------"
npm run build

echo ""
echo -e "${BLUE}6. 选择部署方式${NC}"
echo "------------------------"
echo "1) PM2 部署（推荐）"
echo "2) Docker 部署"
echo "3) 直接运行"
echo ""
read -p "请选择部署方式 (1-3): " deploy_choice

case $deploy_choice in
    1)
        echo ""
        echo -e "${BLUE}使用 PM2 部署...${NC}"
        echo "------------------------"

        # 安装PM2
        if ! command -v pm2 &> /dev/null; then
            echo "安装 PM2..."
            npm install -g pm2
        fi

        # 创建日志目录
        mkdir -p logs

        # 使用ecosystem配置启动
        pm2 start ecosystem.config.js --env production

        # 设置开机自启
        pm2 save
        pm2 startup systemd -u $USER --hp $HOME

        echo ""
        echo -e "${GREEN}✓ PM2 部署完成！${NC}"
        echo ""
        echo "常用命令："
        echo "  pm2 status          - 查看状态"
        echo "  pm2 logs            - 查看日志"
        echo "  pm2 restart all     - 重启所有进程"
        echo "  pm2 monit           - 监控面板"
        ;;

    2)
        echo ""
        echo -e "${BLUE}使用 Docker 部署...${NC}"
        echo "------------------------"

        # 检查Docker
        if ! command -v docker &> /dev/null; then
            echo "安装 Docker..."
            curl -fsSL https://get.docker.com | bash
        fi

        # 构建和启动容器
        docker-compose down 2>/dev/null || true
        docker-compose up -d --build

        echo ""
        echo -e "${GREEN}✓ Docker 部署完成！${NC}"
        echo ""
        echo "常用命令："
        echo "  docker-compose ps   - 查看容器状态"
        echo "  docker-compose logs - 查看日志"
        echo "  docker-compose restart - 重启容器"
        ;;

    3)
        echo ""
        echo -e "${BLUE}直接运行应用...${NC}"
        echo "------------------------"
        PORT=3000 npm start &

        echo ""
        echo -e "${GREEN}✓ 应用已启动！${NC}"
        echo "PID: $!"
        ;;

    *)
        echo -e "${RED}无效选择${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${BLUE}7. 配置 Nginx（可选）${NC}"
echo "------------------------"
read -p "是否需要配置 Nginx? (y/n): " setup_nginx

if [ "$setup_nginx" == "y" ]; then
    if command -v nginx &> /dev/null; then
        echo "复制 Nginx 配置..."
        sudo cp nginx.conf /etc/nginx/sites-available/gift.kuailian8.com
        sudo ln -sf /etc/nginx/sites-available/gift.kuailian8.com /etc/nginx/sites-enabled/

        echo "测试 Nginx 配置..."
        sudo nginx -t

        echo "重载 Nginx..."
        sudo systemctl reload nginx

        echo -e "${GREEN}✓ Nginx 配置完成！${NC}"
    else
        echo -e "${YELLOW}⚠ Nginx 未安装，请手动安装并配置${NC}"
    fi
fi

echo ""
echo "========================================"
echo -e "${GREEN}        ✓ 部署完成！${NC}"
echo "========================================"
echo ""
echo "访问地址："
echo -e "${BLUE}  本地: http://localhost:3000${NC}"
echo -e "${BLUE}  域名: https://gift.kuailian8.com${NC}"
echo ""
echo "测试链接示例："
echo -e "${YELLOW}  https://gift.kuailian8.com/IGnVIYUk${NC}"
echo ""
echo "健康检查："
echo -e "${YELLOW}  curl http://localhost:3000/api/health${NC}"
echo ""
echo "如遇问题，请查看日志："
echo "  - PM2: pm2 logs"
echo "  - Docker: docker-compose logs"
echo "  - 系统: journalctl -u nginx"
echo ""