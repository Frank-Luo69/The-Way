# The Way - GitHub 部署脚本 (PowerShell)

Write-Host "🚀 开始部署到 GitHub..." -ForegroundColor Green

# 检查 Git 是否安装
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Git 未安装，请先安装 Git" -ForegroundColor Red
    Write-Host "下载地址: https://git-scm.com/downloads" -ForegroundColor Yellow
    exit 1
}

# 检查是否在项目目录
if (-not (Test-Path "package.json")) {
    Write-Host "❌ 未找到 package.json，请在项目根目录运行此脚本" -ForegroundColor Red
    exit 1
}

# 检查是否已初始化 Git
if (-not (Test-Path ".git")) {
    Write-Host "📦 初始化 Git 仓库..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git 仓库初始化完成" -ForegroundColor Green
} else {
    Write-Host "✅ Git 仓库已存在" -ForegroundColor Green
}

# 检查 .gitignore 是否存在
if (-not (Test-Path ".gitignore")) {
    Write-Host "⚠️  警告: 未找到 .gitignore 文件" -ForegroundColor Yellow
}

# 添加所有文件
Write-Host "📝 添加文件到 Git..." -ForegroundColor Yellow
git add .

# 检查是否有更改
$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "ℹ️  没有更改需要提交" -ForegroundColor Cyan
} else {
    # 创建提交
    Write-Host "💾 创建提交..." -ForegroundColor Yellow
    $commitMessage = Read-Host "请输入提交信息 (直接回车使用默认信息)"
    if ([string]::IsNullOrWhiteSpace($commitMessage)) {
        $commitMessage = "Initial commit: The Way application"
    }
    
    git commit -m $commitMessage
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ 提交成功" -ForegroundColor Green
    } else {
        Write-Host "❌ 提交失败" -ForegroundColor Red
        exit 1
    }
}

# 检查远程仓库
$remoteUrl = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "📡 配置远程仓库..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "请输入您的 GitHub 仓库 URL:" -ForegroundColor Cyan
    Write-Host "示例: https://github.com/username/the-way.git" -ForegroundColor Gray
    Write-Host "或: git@github.com:username/the-way.git" -ForegroundColor Gray
    Write-Host ""
    
    $repoUrl = Read-Host "GitHub 仓库 URL"
    
    if (-not [string]::IsNullOrWhiteSpace($repoUrl)) {
        git remote add origin $repoUrl
        Write-Host "✅ 远程仓库已添加" -ForegroundColor Green
        $remoteUrl = $repoUrl
    } else {
        Write-Host "⚠️  跳过远程仓库配置" -ForegroundColor Yellow
        Write-Host "您可以稍后手动运行: git remote add origin <your-repo-url>" -ForegroundColor Cyan
    }
} else {
    Write-Host "✅ 远程仓库已配置: $remoteUrl" -ForegroundColor Green
}

# 检查当前分支
$currentBranch = git branch --show-current
if ([string]::IsNullOrWhiteSpace($currentBranch)) {
    # 创建 main 分支
    git checkout -b main
    $currentBranch = "main"
}

# 询问是否推送到 GitHub
Write-Host ""
Write-Host "是否推送到 GitHub? (Y/n)" -ForegroundColor Cyan
$push = Read-Host

if ($push -eq "" -or $push -eq "Y" -or $push -eq "y") {
    if ([string]::IsNullOrWhiteSpace($remoteUrl)) {
        Write-Host "❌ 未配置远程仓库，无法推送" -ForegroundColor Red
        Write-Host "请运行: git remote add origin <your-repo-url>" -ForegroundColor Yellow
    } else {
        Write-Host "🚀 推送到 GitHub..." -ForegroundColor Yellow
        
        # 设置上游分支
        git push -u origin $currentBranch
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ 推送成功！" -ForegroundColor Green
            Write-Host ""
            Write-Host "🎉 部署完成！" -ForegroundColor Green
            Write-Host "您的代码已推送到 GitHub: $remoteUrl" -ForegroundColor Cyan
        } else {
            Write-Host "❌ 推送失败" -ForegroundColor Red
            Write-Host "请检查:" -ForegroundColor Yellow
            Write-Host "1. GitHub 仓库是否存在" -ForegroundColor Yellow
            Write-Host "2. 您是否有推送权限" -ForegroundColor Yellow
            Write-Host "3. 是否已配置认证" -ForegroundColor Yellow
        }
    }
} else {
    Write-Host "⏭️  跳过推送" -ForegroundColor Yellow
    Write-Host "您可以稍后运行: git push -u origin $currentBranch" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "📚 下一步:" -ForegroundColor Cyan
Write-Host "1. 在 GitHub 上查看您的仓库" -ForegroundColor White
Write-Host "2. 配置 GitHub Secrets (如果需要 CI/CD)" -ForegroundColor White
Write-Host "3. 部署到 Vercel 或其他平台" -ForegroundColor White
Write-Host ""
Write-Host "详细说明请查看: GITHUB_DEPLOY.md" -ForegroundColor Gray

