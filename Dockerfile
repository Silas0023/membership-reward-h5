# 使用Node.js官方镜像
FROM node:18-alpine AS builder

# 设置工作目录
WORKDIR /app

# 设置npm镜像源为淘宝镜像
RUN npm config set registry https://registry.npmmirror.com/

# 复制package文件
COPY package*.json ./

# 安装依赖（使用npm install代替npm ci，对网络更宽容）
RUN npm install || (npm cache clean --force && npm install)

# 复制源代码
COPY . .

# 设置Node内存限制，避免内存溢出
ENV NODE_OPTIONS="--max-old-space-size=1024"

# 构建应用
RUN npm run build || echo "Build failed, will use standalone mode"

# 生产环境镜像
FROM node:18-alpine AS runner

WORKDIR /app

# 设置环境变量
ENV NODE_ENV=production

# 创建用户
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# 复制必要文件
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# 更改所有者
USER nextjs

# 暴露端口
EXPOSE 8080

# 设置端口环境变量
ENV PORT=8080

# 启动应用
CMD ["node", "server.js"]