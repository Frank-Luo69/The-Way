# The Way (一道) - 部署指南

极简步骤引擎 + 流程知识市场

## 🚀 快速部署到 GitHub

### 方法一：使用脚本（推荐）

**Windows:**
```bash
cd the-way
deploy-github.bat
```

**PowerShell:**
```powershell
cd the-way
.\deploy-to-github.ps1
```

### 方法二：手动部署

1. **在 GitHub 上创建仓库**
   - 访问 https://github.com
   - 创建新仓库（不要初始化）

2. **初始化并推送**
```bash
cd the-way
git init
git add .
git commit -m "Initial commit: The Way application"
git remote add origin https://github.com/YOUR_USERNAME/the-way.git
git branch -M main
git push -u origin main
```

📖 **详细说明请查看**: [GITHUB_SETUP.md](GITHUB_SETUP.md)

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **数据库**: PostgreSQL
- **ORM**: Prisma
- **认证**: NextAuth.js
- **部署**: Vercel / Docker

## 前置要求

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL >= 15.0 (如果本地部署)
- Docker & Docker Compose (如果使用 Docker 部署)

## 快速开始

### 1. 克隆项目

```bash
git clone <repository-url>
cd the-way
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

复制环境变量示例文件：

```bash
cp env.example .env.local
```

编辑 `.env.local` 文件，配置以下变量：

```env
DATABASE_URL="postgresql://username:password@localhost:5432/the_way?schema=public"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

生成 NEXTAUTH_SECRET：

```bash
openssl rand -base64 32
```

### 4. 设置数据库

#### 使用 Docker Compose（推荐）

```bash
docker-compose up -d postgres
```

#### 手动设置 PostgreSQL

1. 创建数据库：
```sql
CREATE DATABASE the_way;
```

2. 运行 Prisma 迁移：
```bash
npx prisma migrate dev
```

3. 生成 Prisma Client：
```bash
npx prisma generate
```

### 5. 运行开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 上运行。

## 部署方式

### 方式一：Vercel 部署（推荐）

1. **推送代码到 GitHub**

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **在 Vercel 上导入项目**
   - 访问 [Vercel](https://vercel.com)
   - 点击 "New Project"
   - 导入你的 GitHub 仓库
   - 配置环境变量：
     - `DATABASE_URL`: PostgreSQL 数据库连接字符串
     - `NEXTAUTH_SECRET`: 使用 `openssl rand -base64 32` 生成
     - `NEXTAUTH_URL`: 你的 Vercel 部署 URL

3. **配置数据库**
   - 使用 Vercel Postgres 或外部 PostgreSQL 服务
   - 将数据库连接字符串添加到环境变量

4. **部署**
   - Vercel 会自动构建和部署
   - 部署后运行数据库迁移：
   ```bash
   npx prisma migrate deploy
   ```

### 方式二：Docker 部署

1. **构建镜像**

```bash
docker build -t the-way .
```

2. **使用 Docker Compose（推荐）**

```bash
# 启动所有服务（数据库 + 应用）
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

3. **单独运行容器**

```bash
# 启动 PostgreSQL
docker run -d \
  --name the-way-db \
  -e POSTGRES_USER=theway \
  -e POSTGRES_PASSWORD=changeme \
  -e POSTGRES_DB=the_way \
  -p 5432:5432 \
  postgres:15-alpine

# 运行应用
docker run -d \
  --name the-way-app \
  -p 3000:3000 \
  -e DATABASE_URL="postgresql://theway:changeme@host.docker.internal:5432/the_way?schema=public" \
  -e NEXTAUTH_SECRET="your-secret-key" \
  -e NEXTAUTH_URL="http://localhost:3000" \
  the-way
```

### 方式三：服务器部署

1. **准备服务器**
   - Ubuntu 20.04+ 或类似 Linux 发行版
   - 安装 Node.js 18+
   - 安装 PostgreSQL 15+

2. **克隆项目**

```bash
git clone <repository-url>
cd the-way
npm install
```

3. **配置环境变量**

```bash
cp env.example .env.local
nano .env.local
```

4. **设置数据库**

```bash
# 创建数据库
sudo -u postgres psql
CREATE DATABASE the_way;
CREATE USER theway WITH PASSWORD 'your-password';
GRANT ALL PRIVILEGES ON DATABASE the_way TO theway;
\q

# 运行迁移
npx prisma migrate deploy
npx prisma generate
```

5. **构建应用**

```bash
npm run build
```

6. **使用 PM2 运行（推荐）**

```bash
# 安装 PM2
npm install -g pm2

# 启动应用
pm2 start npm --name "the-way" -- start

# 保存 PM2 配置
pm2 save
pm2 startup
```

7. **使用 Nginx 作为反向代理**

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

## 数据库迁移

### 开发环境

```bash
# 创建新的迁移
npx prisma migrate dev --name migration_name

# 重置数据库（开发环境）
npx prisma migrate reset
```

### 生产环境

```bash
# 应用迁移
npx prisma migrate deploy

# 生成 Prisma Client
npx prisma generate
```

## 环境变量说明

| 变量名 | 说明 | 必需 | 示例 |
|--------|------|------|------|
| `DATABASE_URL` | PostgreSQL 连接字符串 | 是 | `postgresql://user:pass@localhost:5432/the_way` |
| `NEXTAUTH_SECRET` | NextAuth 密钥 | 是 | 使用 `openssl rand -base64 32` 生成 |
| `NEXTAUTH_URL` | 应用 URL | 是 | `http://localhost:3000` |
| `NODE_ENV` | 环境模式 | 否 | `production` / `development` |
| `STRIPE_PUBLISHABLE_KEY` | Stripe 公钥 | 否 | 支付功能需要 |
| `STRIPE_SECRET_KEY` | Stripe 私钥 | 否 | 支付功能需要 |
| `OPENAI_API_KEY` | OpenAI API 密钥 | 否 | AI 助手功能需要 |

## 常用命令

```bash
# 开发
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run start        # 启动生产服务器
npm run lint         # 运行 ESLint

# 数据库
npm run prisma:generate  # 生成 Prisma Client
npm run prisma:migrate   # 运行数据库迁移
npm run prisma:studio    # 打开 Prisma Studio
npm run prisma:push      # 推送 schema 到数据库

# 类型检查
npm run type-check   # TypeScript 类型检查
```

## 故障排查

### 数据库连接问题

1. 检查 `DATABASE_URL` 是否正确
2. 确认 PostgreSQL 服务正在运行
3. 检查防火墙设置

### 构建失败

1. 清除 `.next` 目录：`rm -rf .next`
2. 重新安装依赖：`rm -rf node_modules && npm install`
3. 检查 TypeScript 错误：`npm run type-check`

### 认证问题

1. 确认 `NEXTAUTH_SECRET` 已设置
2. 检查 `NEXTAUTH_URL` 是否正确
3. 查看浏览器控制台和服务器日志

## 安全建议

1. **永远不要**将 `.env.local` 提交到版本控制
2. 在生产环境使用强密码
3. 定期更新依赖包
4. 使用 HTTPS（生产环境）
5. 配置防火墙规则
6. 定期备份数据库

## 支持

如有问题，请查看：
- [Next.js 文档](https://nextjs.org/docs)
- [Prisma 文档](https://www.prisma.io/docs)
- [NextAuth.js 文档](https://next-auth.js.org)

## 许可证

MIT License

