@echo off
chcp 65001 >nul
echo 🚀 开始部署到 GitHub...
echo.

REM 检查 Git 是否安装
git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Git 未安装，请先安装 Git
    echo 下载地址: https://git-scm.com/downloads
    pause
    exit /b 1
)

REM 检查是否在项目目录
if not exist "package.json" (
    echo ❌ 未找到 package.json，请在项目根目录运行此脚本
    pause
    exit /b 1
)

REM 检查是否已初始化 Git
if not exist ".git" (
    echo 📦 初始化 Git 仓库...
    git init
    echo ✅ Git 仓库初始化完成
) else (
    echo ✅ Git 仓库已存在
)

REM 添加所有文件
echo 📝 添加文件到 Git...
git add .

REM 检查是否有更改
git diff --cached --quiet
if errorlevel 1 (
    echo 💾 创建提交...
    set /p commitMessage="请输入提交信息 (直接回车使用默认信息): "
    if "!commitMessage!"=="" set commitMessage=Initial commit: The Way application
    git commit -m "!commitMessage!"
    if errorlevel 1 (
        echo ❌ 提交失败
        pause
        exit /b 1
    )
    echo ✅ 提交成功
) else (
    echo ℹ️  没有更改需要提交
)

REM 检查远程仓库
git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo 📡 配置远程仓库...
    echo.
    echo 请输入您的 GitHub 仓库 URL:
    echo 示例: https://github.com/username/the-way.git
    echo.
    set /p repoUrl="GitHub 仓库 URL: "
    if not "!repoUrl!"=="" (
        git remote add origin "!repoUrl!"
        echo ✅ 远程仓库已添加
    ) else (
        echo ⚠️  跳过远程仓库配置
        echo 您可以稍后手动运行: git remote add origin ^<your-repo-url^>
    )
) else (
    git remote get-url origin
    echo ✅ 远程仓库已配置
)

REM 检查当前分支
for /f "tokens=*" %%i in ('git branch --show-current') do set currentBranch=%%i
if "!currentBranch!"=="" (
    git checkout -b main
    set currentBranch=main
)

REM 询问是否推送到 GitHub
echo.
set /p push="是否推送到 GitHub? (Y/n): "
if /i "!push!"=="" set push=Y
if /i "!push!"=="Y" (
    echo 🚀 推送到 GitHub...
    git push -u origin !currentBranch!
    if errorlevel 1 (
        echo ❌ 推送失败
        echo 请检查:
        echo 1. GitHub 仓库是否存在
        echo 2. 您是否有推送权限
        echo 3. 是否已配置认证
        pause
        exit /b 1
    )
    echo ✅ 推送成功！
    echo.
    echo 🎉 部署完成！
) else (
    echo ⏭️  跳过推送
    echo 您可以稍后运行: git push -u origin !currentBranch!
)

echo.
echo 📚 下一步:
echo 1. 在 GitHub 上查看您的仓库
echo 2. 配置 GitHub Secrets (如果需要 CI/CD)
echo 3. 部署到 Vercel 或其他平台
echo.
echo 详细说明请查看: GITHUB_SETUP.md
echo.
pause

