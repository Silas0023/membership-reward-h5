#!/bin/bash

# 本地构建后部署脚本
echo "========================================"
echo "   本地构建 + 服务器部署方案"
echo "========================================"
echo ""
echo "这个脚本在本地机器上构建，然后上传到服务器"
echo ""

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

# 配置
SERVER_IP="你的服务器IP"
SERVER_USER="root"
SERVER_PATH="/www/wwwroot/gift.kuailian8.com"

echo -e "${BLUE}1. 安装依赖...${NC}"
npm config set registry https://registry.npmmirror.com/
npm install

echo ""
echo -e "${BLUE}2. 本地构建...${NC}"
NODE_OPTIONS="--max-old-space-size=2048" npm run build

echo ""
echo -e "${BLUE}3. 创建部署包...${NC}"
rm -rf deploy-package
mkdir deploy-package

# 复制必要文件
cp -r .next deploy-package/
cp -r public deploy-package/
cp -r src deploy-package/
cp package*.json deploy-package/
cp ecosystem.config.js deploy-package/
cp next.config.ts deploy-package/
cp tsconfig.json deploy-package/
cp postcss.config.mjs deploy-package/

# 创建启动脚本
cat > deploy-package/start.sh << 'EOF'
#!/bin/bash
export NODE_ENV=production
export PORT=8080
export DB_HOST=35.215.172.13
export DB_USER=root
export DB_PASSWORD='ew*,t4X335UM'
export DB_NAME=openai

# 安装生产依赖
npm install --production

# 启动服务
npm start
EOF

chmod +x deploy-package/start.sh

echo ""
echo -e "${BLUE}4. 压缩部署包...${NC}"
tar -czf deploy-package.tar.gz deploy-package/

echo ""
echo -e "${BLUE}5. 上传到服务器...${NC}"
echo "请执行以下命令上传到服务器："
echo ""
echo -e "${YELLOW}scp deploy-package.tar.gz ${SERVER_USER}@${SERVER_IP}:${SERVER_PATH}/${NC}"
echo ""
echo "然后在服务器上执行："
echo -e "${YELLOW}cd ${SERVER_PATH}${NC}"
echo -e "${YELLOW}tar -xzf deploy-package.tar.gz${NC}"
echo -e "${YELLOW}cd deploy-package${NC}"
echo -e "${YELLOW}./start.sh${NC}"
echo ""
echo "或使用PM2："
echo -e "${YELLOW}pm2 start ecosystem.config.js${NC}"

echo ""
echo -e "${GREEN}✓ 本地构建完成！${NC}"