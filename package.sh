#!/bin/bash

# 打包脚本 - 创建部署包
set -e

echo "========================================"
echo "   创建部署包 - 会员奖励系统"
echo "========================================"
echo ""

# 定义打包文件名
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
PACKAGE_NAME="membership-reward-h5_${TIMESTAMP}.zip"

# 清理旧的打包文件
rm -f membership-reward-h5*.zip

echo "1. 准备打包文件..."

# 创建临时目录
TEMP_DIR="temp_package"
rm -rf $TEMP_DIR
mkdir -p $TEMP_DIR

# 复制必要文件到临时目录
echo "2. 复制项目文件..."
cp -r src $TEMP_DIR/
cp -r public $TEMP_DIR/ 2>/dev/null || true
cp package*.json $TEMP_DIR/
cp next.config.ts $TEMP_DIR/
cp tsconfig.json $TEMP_DIR/
cp postcss.config.mjs $TEMP_DIR/
cp .eslintrc.json $TEMP_DIR/ 2>/dev/null || true
cp eslint.config.mjs $TEMP_DIR/ 2>/dev/null || true

# 复制部署相关文件
echo "3. 复制部署配置..."
cp Dockerfile $TEMP_DIR/
cp docker-compose.yml $TEMP_DIR/
cp ecosystem.config.js $TEMP_DIR/
cp nginx.conf $TEMP_DIR/
cp create_reward_claim_table.sql $TEMP_DIR/

# 复制部署脚本
echo "4. 复制部署脚本..."
cp quick-deploy.sh $TEMP_DIR/
cp docker-deploy.sh $TEMP_DIR/
cp fix-npm.sh $TEMP_DIR/
cp deploy.sh $TEMP_DIR/

# 复制文档
echo "5. 复制文档..."
cp DEPLOYMENT.md $TEMP_DIR/
cp CLAUDE.md $TEMP_DIR/
cp 部署说明.txt $TEMP_DIR/ 2>/dev/null || true

# 创建zip包
echo "6. 创建ZIP包..."
cd $TEMP_DIR
zip -r ../$PACKAGE_NAME . -q
cd ..

# 清理临时目录
echo "7. 清理临时文件..."
rm -rf $TEMP_DIR

# 显示打包结果
echo ""
echo "========================================"
echo "✓ 打包完成！"
echo "========================================"
echo ""
echo "打包文件: $PACKAGE_NAME"
echo "文件大小: $(du -h $PACKAGE_NAME | cut -f1)"
echo ""
echo "部署步骤:"
echo "1. 上传 $PACKAGE_NAME 到服务器"
echo "2. 解压: unzip $PACKAGE_NAME"
echo "3. 运行部署脚本:"
echo "   - 快速部署: ./quick-deploy.sh"
echo "   - Docker部署: ./docker-deploy.sh"
echo ""