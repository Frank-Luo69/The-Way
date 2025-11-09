# GitHub 部署快速指南

## 🚀 快速开始

### 方法一：使用 PowerShell 脚本（推荐）

1. 在 PowerShell 中运行：
```powershell
cd the-way
.\deploy-to-github.ps1
```

2. 按照提示操作

### 方法二：手动部署

#### 步骤 1: 在 GitHub 上创建仓库

1. 访问 https://github.com
2. 点击右上角 "+" > "New repository"
3. 填写信息：
   - 仓库名: `the-way` (或您喜欢的名称)
   - 描述: 极简步骤引擎 + 流程知识市场
   - 选择 Public 或 Private
   - **不要**勾选初始化选项
4. 点击 "Create repository"

#### 步骤 2: 初始化 Git 并推送

在项目目录 (`the-way`) 中打开 PowerShell 或 Git Bash，运行：

```bash
# 1. 初始化 Git 仓库
git init

# 2. 添加所有文件
git add .

# 3. 创建初始提交
git commit -m "Initial commit: The Way application"

# 4. 添加远程仓库（替换 YOUR_USERNAME 为您的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/the-way.git

# 5. 重命名分支为 main
git branch -M main

# 6. 推送到 GitHub
git push -u origin main
```

#### 步骤 3: 配置认证

如果推送时要求认证，您需要：

**选项 A: 使用 Personal Access Token (推荐)**

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 选择权限: `repo` (全部权限)
4. 生成并复制 token
5. 推送时使用 token 作为密码

**选项 B: 使用 SSH 密钥**

1. 生成 SSH 密钥：
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

2. 将公钥添加到 GitHub：
   - 复制 `~/.ssh/id_ed25519.pub` 的内容
   - 在 GitHub 设置中添加 SSH 密钥

3. 使用 SSH URL：
```bash
git remote set-url origin git@github.com:YOUR_USERNAME/the-way.git
```

## 📋 完整命令清单

```bash
# 进入项目目录
cd the-way

# 初始化 Git
git init

# 配置用户信息（如果未配置）
git config user.name "Your Name"
git config user.email "your.email@example.com"

# 添加文件
git add .

# 提交
git commit -m "Initial commit: The Way application"

# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/the-way.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

## ✅ 验证部署

推送成功后，访问您的 GitHub 仓库：
```
https://github.com/YOUR_USERNAME/the-way
```

您应该能看到所有文件都已上传。

## 🔄 后续更新

以后更新代码时：

```bash
# 添加更改
git add .

# 提交
git commit -m "您的更改描述"

# 推送
git push
```

## 🌐 部署到 Vercel

代码推送到 GitHub 后，可以部署到 Vercel：

1. 访问 https://vercel.com
2. 点击 "New Project"
3. 导入您的 GitHub 仓库
4. 配置环境变量
5. 点击 "Deploy"

详细说明请查看 `DEPLOY.md`

## ⚠️ 注意事项

1. **不要提交敏感信息**：
   - `.env.local` 文件已在 `.gitignore` 中
   - 确保没有提交密码、API 密钥等

2. **node_modules 不会被提交**：
   - 已在 `.gitignore` 中配置
   - 部署时 Vercel 会自动安装

3. **数据库迁移**：
   - 生产环境需要运行 `npx prisma migrate deploy`
   - 在 Vercel 部署后配置数据库连接

## 🆘 遇到问题？

### 问题 1: 推送被拒绝

```bash
# 先拉取远程更改
git pull origin main --rebase

# 然后再推送
git push origin main
```

### 问题 2: 认证失败

- 检查是否使用了正确的用户名和 token
- 确认 token 有 `repo` 权限
- 尝试使用 SSH 方式

### 问题 3: 文件太大

- 确保 `node_modules` 在 `.gitignore` 中
- 检查是否有大文件需要排除

## 📚 相关文档

- [完整部署指南](DEPLOY.md)
- [快速开始](QUICKSTART.md)
- [GitHub 文档](https://docs.github.com)

