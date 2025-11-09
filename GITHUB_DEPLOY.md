# GitHub 部署指南

本指南将帮助您将 The Way 应用部署到 GitHub。

## 步骤 1: 在 GitHub 上创建仓库

1. 访问 [GitHub](https://github.com)
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - **Repository name**: `the-way` (或您喜欢的名称)
   - **Description**: 极简步骤引擎 + 流程知识市场
   - **Visibility**: 选择 Public 或 Private
   - **不要**初始化 README、.gitignore 或 license（我们已经有了）
4. 点击 "Create repository"

## 步骤 2: 初始化本地 Git 仓库

在项目目录中运行以下命令：

```bash
# 进入项目目录
cd the-way

# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 创建初始提交
git commit -m "Initial commit: The Way application"
```

## 步骤 3: 连接到 GitHub 仓库

```bash
# 添加远程仓库（将 YOUR_USERNAME 替换为您的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/the-way.git

# 或者使用 SSH（如果您配置了 SSH 密钥）
# git remote add origin git@github.com:YOUR_USERNAME/the-way.git

# 重命名分支为 main（如果需要）
git branch -M main

# 推送到 GitHub
git push -u origin main
```

## 步骤 4: 配置 GitHub Secrets（用于 CI/CD）

如果您想使用 GitHub Actions 自动部署，需要配置以下 Secrets：

1. 在 GitHub 仓库页面，点击 **Settings** > **Secrets and variables** > **Actions**
2. 点击 **New repository secret**，添加以下密钥：

   - `DATABASE_URL`: 您的 PostgreSQL 数据库连接字符串
   - `NEXTAUTH_SECRET`: 使用 `openssl rand -base64 32` 生成
   - `NEXTAUTH_URL`: 您的应用 URL（如 `https://your-app.vercel.app`）

## 步骤 5: 自动部署到 Vercel

### 方式一：通过 Vercel GitHub 集成

1. 访问 [Vercel](https://vercel.com)
2. 点击 "New Project"
3. 导入您的 GitHub 仓库
4. 配置环境变量：
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
5. 点击 "Deploy"

### 方式二：使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录 Vercel
vercel login

# 部署项目
cd the-way
vercel

# 生产环境部署
vercel --prod
```

## 常用 Git 命令

```bash
# 查看状态
git status

# 添加文件
git add .

# 提交更改
git commit -m "Your commit message"

# 推送到 GitHub
git push

# 拉取最新更改
git pull

# 查看提交历史
git log

# 创建新分支
git checkout -b feature/your-feature

# 切换分支
git checkout main

# 合并分支
git merge feature/your-feature
```

## 保护敏感信息

⚠️ **重要**: 确保以下文件不会被提交到 GitHub：

- `.env.local`
- `.env`
- `node_modules/`
- `.next/`

这些文件已经在 `.gitignore` 中配置，但请再次确认。

## 故障排查

### 问题 1: 推送被拒绝

**解决方案**:
```bash
# 先拉取远程更改
git pull origin main --rebase

# 然后再推送
git push origin main
```

### 问题 2: 认证失败

**解决方案**:
- 使用 Personal Access Token 代替密码
- 或配置 SSH 密钥

### 问题 3: 文件太大

**解决方案**:
- 确保 `node_modules` 和 `.next` 在 `.gitignore` 中
- 使用 Git LFS 处理大文件（如果需要）

## 下一步

- ✅ 代码已推送到 GitHub
- 🔄 配置 CI/CD 自动化部署
- 🌐 部署到 Vercel 或其他平台
- 📝 添加项目文档
- 🐛 设置 Issue 模板
- 🔒 配置分支保护规则

## 需要帮助？

- [GitHub 文档](https://docs.github.com)
- [Git 文档](https://git-scm.com/doc)
- [Vercel 文档](https://vercel.com/docs)

