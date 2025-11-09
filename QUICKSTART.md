# 快速开始指南

## 5 分钟快速部署

### 方式一：使用部署脚本（推荐）

```bash
# 1. 进入项目目录
cd the-way

# 2. 给脚本添加执行权限
chmod +x deploy.sh

# 3. 运行部署脚本
./deploy.sh
```

脚本会自动：
- ✅ 检查系统要求
- ✅ 安装依赖
- ✅ 创建环境变量文件
- ✅ 设置数据库
- ✅ 构建应用

### 方式二：手动部署

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量
cp env.example .env.local
# 编辑 .env.local 文件，配置数据库连接等信息

# 3. 设置数据库（使用 Docker Compose）
docker-compose up -d postgres

# 4. 生成 Prisma Client
npx prisma generate

# 5. 运行数据库迁移
npx prisma migrate dev

# 6. 启动开发服务器
npm run dev
```

## 环境变量配置

### 必需配置

编辑 `.env.local` 文件：

```env
# 数据库配置
DATABASE_URL="postgresql://username:password@localhost:5432/the_way?schema=public"

# NextAuth 配置
NEXTAUTH_SECRET="your-secret-key-here"  # 使用 openssl rand -base64 32 生成
NEXTAUTH_URL="http://localhost:3000"
```

### 生成 NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

## 访问应用

开发模式启动后，访问：http://localhost:3000

## 常见问题

### 1. 数据库连接失败

**解决方案**:
- 检查 PostgreSQL 是否运行：`docker-compose ps`
- 确认 `DATABASE_URL` 配置正确
- 检查数据库用户权限

### 2. 端口被占用

**解决方案**:
```bash
# 更改端口
PORT=3001 npm run dev
```

### 3. Prisma Client 生成失败

**解决方案**:
```bash
# 清除并重新生成
rm -rf node_modules/.prisma
npx prisma generate
```

## 下一步

- 📖 查看 [完整部署指南](DEPLOY.md)
- 📚 阅读 [项目文档](README.md)
- 🐳 了解 [Docker 部署](DEPLOY.md#docker-部署)

## 需要帮助？

- 查看 [故障排查](DEPLOY.md#故障排查)
- 查看项目 Issues
- 阅读相关文档

