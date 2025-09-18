#!/bin/bash

# npm网络问题修复脚本
echo "========================================"
echo "   修复NPM网络问题"
echo "========================================"

# 1. 配置淘宝镜像源
echo "1. 配置npm使用淘宝镜像源..."
npm config set registry https://registry.npmmirror.com/

# 2. 设置更长的超时时间
echo "2. 设置npm超时参数..."
npm config set timeout 300000
npm config set fetch-timeout 300000
npm config set fetch-retry-mintimeout 20000
npm config set fetch-retry-maxtimeout 120000
npm config set fetch-retries 5

# 3. 清理npm缓存
echo "3. 清理npm缓存..."
npm cache clean --force

# 4. 删除旧的node_modules和package-lock.json
echo "4. 删除旧的依赖文件..."
rm -rf node_modules
rm -f package-lock.json

# 5. 查看当前配置
echo ""
echo "当前npm配置："
npm config get registry
echo ""

# 6. 安装依赖
echo "5. 开始安装依赖..."
npm install --verbose

echo ""
echo "========================================"
echo "   依赖安装完成！"
echo "========================================"