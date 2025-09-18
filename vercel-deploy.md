# Vercel 部署指南

## 准备工作

1. 注册 Vercel 账号: https://vercel.com/signup
2. 安装 Vercel CLI（可选）:
```bash
npm i -g vercel
```

## 方法一：通过 GitHub 部署（推荐）

### 1. 推送代码到 GitHub

```bash
# 初始化 Git 仓库（如果还没有）
git init
git add .
git commit -m "Initial commit for Vercel deployment"

# 添加远程仓库
git remote add origin https://github.com/你的用户名/membership-reward-h5.git
git push -u origin main
```

### 2. 在 Vercel 导入项目

1. 访问 https://vercel.com/new
2. 点击 "Import Git Repository"
3. 选择你的 GitHub 仓库
4. 配置项目：
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: npm run build
   - Output Directory: .next

### 3. 配置环境变量

在 Vercel 项目设置中添加环境变量：

```
DB_HOST=35.215.172.13
DB_USER=root
DB_PASSWORD=ew*,t4X335UM
DB_NAME=openai
EXTERNAL_API_URL=https://23456787.xyz/me/clickPass/ap
```

## 方法二：通过 Vercel CLI 部署

### 1. 登录 Vercel

```bash
vercel login
```

### 2. 部署项目

```bash
# 在项目根目录执行
vercel

# 或者直接部署到生产环境
vercel --prod
```

### 3. 设置环境变量

```bash
# 设置环境变量
vercel env add DB_HOST
vercel env add DB_USER
vercel env add DB_PASSWORD
vercel env add DB_NAME
vercel env add EXTERNAL_API_URL
```

## 方法三：直接上传部署

1. 访问 https://vercel.com/new
2. 点击 "Upload Folder"
3. 上传项目文件夹
4. 配置环境变量

## 部署后配置

### 自定义域名

1. 在 Vercel 项目设置中点击 "Domains"
2. 添加你的域名（如 gift.kuailian8.com）
3. 按照提示配置 DNS：
   - CNAME 记录：指向 cname.vercel-dns.com
   - 或 A 记录：指向 76.76.21.21

### 区域配置

项目已配置为部署到香港区域（hkg1），可以在 vercel.json 中修改：

```json
"regions": ["hkg1"]  // 可选: hkg1(香港), sin1(新加坡), etc.
```

## 常用命令

```bash
# 查看部署状态
vercel ls

# 查看日志
vercel logs

# 查看环境变量
vercel env ls

# 重新部署
vercel --prod

# 回滚到上个版本
vercel rollback
```

## 优势

1. **无需服务器**：Vercel 提供免费托管
2. **自动扩容**：根据流量自动扩展
3. **全球 CDN**：自动分发到全球边缘节点
4. **自动 HTTPS**：免费 SSL 证书
5. **自动部署**：推送代码自动部署

## 限制

免费版限制：
- 100GB 带宽/月
- 100 次部署/天
- 10 秒函数执行时间
- 1024MB 函数内存

## 故障排除

如果部署失败，检查：
1. Node.js 版本是否兼容（需要 18+）
2. 环境变量是否正确配置
3. 数据库连接是否正常（注意 IP 白名单）
4. 构建日志中的错误信息

## 监控

Vercel 提供内置监控：
- 访问 Analytics 查看流量
- 查看 Functions 执行情况
- 监控错误日志