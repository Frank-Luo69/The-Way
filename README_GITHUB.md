# GitHub 部署说明

## 📋 前置要求

- Git 已安装
- GitHub 账户
- 项目代码已准备就绪

## 🎯 三步完成部署

### 1️⃣ 在 GitHub 上创建仓库

1. 访问 https://github.com
2. 点击右上角 "+" > "New repository"
3. 填写信息：
   - **Repository name**: `the-way`
   - **Description**: 极简步骤引擎 + 流程知识市场
   - **Visibility**: Public 或 Private
   - **不要勾选**任何初始化选项
4. 点击 "Create repository"

### 2️⃣ 运行部署脚本

**Windows 用户:**
```cmd
cd the-way
deploy-github.bat
```

**PowerShell 用户:**
```powershell
cd the-way
.\deploy-to-github.ps1
```

**手动部署:**
```bash
cd the-way
git init
git add .
git commit -m "Initial commit: The Way application"
git remote add origin https://github.com/YOUR_USERNAME/the-way.git
git branch -M main
git push -u origin main
```

### 3️⃣ 完成认证

如果提示输入用户名和密码：
- **用户名**: 您的 GitHub 用户名
- **密码**: 使用 Personal Access Token（不是 GitHub 密码）

**生成 Token:**
1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 选择 `repo` 权限
4. 生成并复制 token
5. 使用 token 作为密码

## ✅ 验证部署

访问您的仓库 URL：
```
https://github.com/YOUR_USERNAME/the-way
```

您应该能看到所有文件都已上传。

## 🔄 后续更新代码

```bash
git add .
git commit -m "您的更改描述"
git push
```

## 🌐 部署到 Vercel

1. 访问 https://vercel.com
2. 点击 "New Project"
3. 导入您的 GitHub 仓库
4. 配置环境变量
5. 点击 "Deploy"

## 📚 更多信息

- [完整部署指南](DEPLOY.md)
- [GitHub 设置指南](GITHUB_SETUP.md)
- [快速开始](QUICKSTART.md)

## ⚠️ 重要提示

1. **不要提交敏感信息**
   - `.env.local` 已在 `.gitignore` 中
   - 确保没有提交密码、API 密钥

2. **node_modules 不会被提交**
   - 已在 `.gitignore` 中配置
   - 部署时会自动安装

3. **首次推送可能需要认证**
   - 使用 Personal Access Token
   - 或配置 SSH 密钥

## 🆘 常见问题

### Q: 推送被拒绝？
A: 先拉取远程更改：
```bash
git pull origin main --rebase
git push origin main
```

### Q: 认证失败？
A: 
- 检查用户名和 token 是否正确
- 确认 token 有 `repo` 权限
- 尝试使用 SSH 方式

### Q: 文件太大？
A: 
- 确保 `node_modules` 在 `.gitignore` 中
- 检查是否有大文件需要排除

## 📞 需要帮助？

查看详细文档：
- [GITHUB_SETUP.md](GITHUB_SETUP.md) - 详细设置指南
- [DEPLOY.md](DEPLOY.md) - 完整部署指南
- [README.md](README.md) - 项目文档

