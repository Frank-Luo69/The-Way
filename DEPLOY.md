# 部署指南

本文档提供了 The Way (一道) 应用的详细部署说明。

## 目录

- [快速开始](#快速开始)
- [Vercel 部署](#vercel-部署推荐)
- [Docker 部署](#docker-部署)
- [服务器部署](#服务器部署)
- [环境变量配置](#环境变量配置)
- [数据库迁移](#数据库迁移)
- [故障排查](#故障排查)

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp env.example .env.local
```

编辑 `.env.local` 并配置必要的环境变量。

### 3. 设置数据库

```bash
# 使用 Docker Compose 启动 PostgreSQL
docker-compose up -d postgres

# 或手动创建数据库后运行迁移
npx prisma migrate dev
```

### 4. 运行应用

```bash
# 开发模式
npm run dev

# 生产模式
npm run build
npm start
```

## Vercel 部署（推荐）

### 前置要求

- GitHub 账户
- Vercel 账户
- PostgreSQL 数据库（可使用 Vercel Postgres）

### 步骤

1. **推送代码到 GitHub**

```bash
git add .
git commit -m "准备部署"
git push origin main
```

2. **在 Vercel 上创建项目**

   - 访问 [Vercel](https://vercel.com)
   - 点击 "New Project"
   - 选择你的 GitHub 仓库
   - 点击 "Import"

3. **配置环境变量**

   在 Vercel 项目设置中添加以下环境变量：

   ```
   DATABASE_URL=your-database-url
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=https://your-app.vercel.app
   ```

4. **配置构建命令**

   Vercel 会自动检测 Next.js 项目，但确保构建命令包含：

   ```json
   {
     "buildCommand": "prisma generate && next build"
   }
   ```

5. **部署后运行数据库迁移**

   在 Vercel 的部署日志中或使用 Vercel CLI：

   ```bash
   vercel env pull .env.local
   npx prisma migrate deploy
   ```

### Vercel Postgres 设置

1. 在 Vercel 项目中选择 "Storage"
2. 创建新的 Postgres 数据库
3. 复制连接字符串到环境变量 `DATABASE_URL`

## Docker 部署

### 使用 Docker Compose（推荐）

1. **配置环境变量**

   编辑 `docker-compose.yml` 中的环境变量，或创建 `.env` 文件：

   ```env
   DATABASE_URL=postgresql://theway:changeme@postgres:5432/the_way
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=http://localhost:3000
   ```

2. **启动服务**

   ```bash
   docker-compose up -d
   ```

3. **查看日志**

   ```bash
   docker-compose logs -f app
   ```

4. **停止服务**

   ```bash
   docker-compose down
   ```

### 手动 Docker 部署

1. **构建镜像**

   ```bash
   docker build -t the-way .
   ```

2. **运行容器**

   ```bash
   docker run -d \
     --name the-way-app \
     -p 3000:3000 \
     -e DATABASE_URL="postgresql://user:pass@host:5432/the_way" \
     -e NEXTAUTH_SECRET="your-secret" \
     -e NEXTAUTH_URL="http://localhost:3000" \
     the-way
   ```

## 服务器部署

### 前置要求

- Ubuntu 20.04+ 或 CentOS 8+
- Node.js 18+
- PostgreSQL 15+
- Nginx（可选）
- PM2（推荐）

### 步骤

1. **安装 Node.js**

   ```bash
   # Ubuntu
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # CentOS
   curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
   sudo yum install -y nodejs
   ```

2. **安装 PostgreSQL**

   ```bash
   # Ubuntu
   sudo apt update
   sudo apt install postgresql postgresql-contrib

   # CentOS
   sudo yum install postgresql-server postgresql-contrib
   ```

3. **设置数据库**

   ```bash
   sudo -u postgres psql
   CREATE DATABASE the_way;
   CREATE USER theway WITH PASSWORD 'your-password';
   GRANT ALL PRIVILEGES ON DATABASE the_way TO theway;
   \q
   ```

4. **部署应用**

   ```bash
   # 克隆项目
   git clone <repository-url>
   cd the-way

   # 安装依赖
   npm install

   # 配置环境变量
   cp env.example .env.local
   nano .env.local

   # 运行数据库迁移
   npx prisma migrate deploy
   npx prisma generate

   # 构建应用
   npm run build
   ```

5. **使用 PM2 运行**

   ```bash
   # 安装 PM2
   npm install -g pm2

   # 启动应用
   pm2 start npm --name "the-way" -- start

   # 保存配置
   pm2 save
   pm2 startup
   ```

6. **配置 Nginx（可选）**

   创建 `/etc/nginx/sites-available/the-way`:

   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   启用站点：

   ```bash
   sudo ln -s /etc/nginx/sites-available/the-way /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

7. **配置 SSL（可选）**

   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

## 环境变量配置

### 必需变量

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `DATABASE_URL` | PostgreSQL 连接字符串 | `postgresql://user:pass@localhost:5432/the_way` |
| `NEXTAUTH_SECRET` | NextAuth 密钥 | 使用 `openssl rand -base64 32` 生成 |
| `NEXTAUTH_URL` | 应用 URL | `http://localhost:3000` |

### 可选变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `NODE_ENV` | 环境模式 | `development` |
| `STRIPE_PUBLISHABLE_KEY` | Stripe 公钥 | - |
| `STRIPE_SECRET_KEY` | Stripe 私钥 | - |
| `OPENAI_API_KEY` | OpenAI API 密钥 | - |

### 生成 NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

## 数据库迁移

### 开发环境

```bash
# 创建迁移
npx prisma migrate dev --name migration_name

# 重置数据库
npx prisma migrate reset
```

### 生产环境

```bash
# 应用迁移
npx prisma migrate deploy

# 生成 Prisma Client
npx prisma generate
```

### 查看数据库

```bash
# 打开 Prisma Studio
npx prisma studio
```

## 故障排查

### 数据库连接问题

**问题**: 无法连接到数据库

**解决方案**:
1. 检查 `DATABASE_URL` 是否正确
2. 确认 PostgreSQL 服务正在运行
3. 检查防火墙设置
4. 验证数据库用户权限

```bash
# 测试数据库连接
psql $DATABASE_URL -c "SELECT 1"
```

### 构建失败

**问题**: `npm run build` 失败

**解决方案**:
1. 清除缓存：`rm -rf .next node_modules`
2. 重新安装依赖：`npm install`
3. 检查 TypeScript 错误：`npm run type-check`
4. 检查环境变量是否配置正确

### 认证问题

**问题**: NextAuth 认证不工作

**解决方案**:
1. 确认 `NEXTAUTH_SECRET` 已设置
2. 检查 `NEXTAUTH_URL` 是否正确（生产环境必须使用 HTTPS）
3. 查看浏览器控制台和服务器日志
4. 确认数据库中的 Session 表已创建

### 端口占用

**问题**: 端口 3000 已被占用

**解决方案**:
1. 更改端口：`PORT=3001 npm start`
2. 或杀死占用端口的进程：

```bash
# Linux/Mac
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Docker 问题

**问题**: Docker 容器无法启动

**解决方案**:
1. 查看日志：`docker-compose logs app`
2. 检查环境变量配置
3. 确认数据库连接正常
4. 重建镜像：`docker-compose build --no-cache`

## 性能优化

### 生产环境建议

1. **启用缓存**
   - 使用 Redis 进行会话存储
   - 配置 CDN 加速静态资源

2. **数据库优化**
   - 添加适当的索引
   - 使用连接池
   - 定期备份数据库

3. **监控**
   - 设置应用监控（如 Sentry）
   - 配置日志收集
   - 监控服务器资源使用

## 安全建议

1. **永远不要**将 `.env.local` 提交到版本控制
2. 在生产环境使用强密码
3. 定期更新依赖包：`npm audit fix`
4. 使用 HTTPS（生产环境必须）
5. 配置防火墙规则
6. 定期备份数据库
7. 使用环境变量管理敏感信息
8. 启用 CORS 保护
9. 实施速率限制
10. 定期进行安全审计

## 支持

如有问题，请查看：
- [Next.js 文档](https://nextjs.org/docs)
- [Prisma 文档](https://www.prisma.io/docs)
- [NextAuth.js 文档](https://next-auth.js.org)
- [Docker 文档](https://docs.docker.com)

## 更新应用

### 更新代码

```bash
git pull origin main
npm install
npm run build
pm2 restart the-way  # 如果使用 PM2
```

### 更新数据库

```bash
npx prisma migrate deploy
npx prisma generate
```

### 更新 Docker 镜像

```bash
docker-compose pull
docker-compose up -d
```

