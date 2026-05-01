# Evokomoribi B2B Website - GitHub 部署脚本 (Windows PowerShell)
# 用途：自动化 Git 初始化和推送到 GitHub

Write-Host "🚀 Evokomoribi B2B Website - GitHub 部署工具" -ForegroundColor Cyan
Write-Host "==============================================" -ForegroundColor Cyan
Write-Host ""

# 检查是否已安装 Git
try {
    $gitVersion = git --version
    Write-Host "✅ Git 已安装: $gitVersion" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ 错误：未检测到 Git" -ForegroundColor Red
    Write-Host "请先安装 Git: https://git-scm.com/downloads" -ForegroundColor Yellow
    exit 1
}

# 检查 Git 配置
try {
    $gitName = git config --global user.name
    if ([string]::IsNullOrWhiteSpace($gitName)) {
        throw "Name not set"
    }
} catch {
    Write-Host "⚠️  未配置 Git 用户名" -ForegroundColor Yellow
    $gitName = Read-Host "请输入您的名字"
    git config --global user.name $gitName
}

try {
    $gitEmail = git config --global user.email
    if ([string]::IsNullOrWhiteSpace($gitEmail)) {
        throw "Email not set"
    }
} catch {
    Write-Host "⚠️  未配置 Git 邮箱" -ForegroundColor Yellow
    $gitEmail = Read-Host "请输入您的邮箱"
    git config --global user.email $gitEmail
}

Write-Host "✅ Git 配置完成" -ForegroundColor Green
Write-Host "   用户名: $(git config --global user.name)" -ForegroundColor Gray
Write-Host "   邮箱: $(git config --global user.email)" -ForegroundColor Gray
Write-Host ""

# 获取 GitHub 仓库 URL
Write-Host "📝 请输入您的 GitHub 仓库 URL" -ForegroundColor Cyan
Write-Host "   示例: https://github.com/username/evokomoribi-website.git" -ForegroundColor Gray
$repoUrl = Read-Host "仓库 URL"

if ([string]::IsNullOrWhiteSpace($repoUrl)) {
    Write-Host "❌ 错误：仓库 URL 不能为空" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✅ 仓库 URL: $repoUrl" -ForegroundColor Green
Write-Host ""

# 获取提交信息
$commitMsg = Read-Host "提交信息 (回车使用默认)"
if ([string]::IsNullOrWhiteSpace($commitMsg)) {
    $commitMsg = "Initial commit - Evokomoribi B2B Website"
}

Write-Host ""
Write-Host "📦 开始部署流程..." -ForegroundColor Cyan
Write-Host ""

# 检查是否已经是 Git 仓库
if (Test-Path ".git") {
    Write-Host "⚠️  检测到已存在的 .git 目录" -ForegroundColor Yellow
    $resetGit = Read-Host "是否删除并重新初始化? (y/n)"
    if ($resetGit -eq "y") {
        Write-Host "🗑️  删除现有 .git 目录..." -ForegroundColor Yellow
        Remove-Item -Recurse -Force .git
    } else {
        Write-Host "ℹ️  使用现有 Git 仓库" -ForegroundColor Gray
    }
}

# 初始化 Git 仓库
if (-not (Test-Path ".git")) {
    Write-Host "📁 初始化 Git 仓库..." -ForegroundColor Cyan
    git init
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Git 初始化失败" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Git 仓库初始化完成" -ForegroundColor Green
}

# 添加所有文件
Write-Host ""
Write-Host "📂 添加文件到 Git..." -ForegroundColor Cyan
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 添加文件失败" -ForegroundColor Red
    exit 1
}
Write-Host "✅ 文件添加完成" -ForegroundColor Green

# 创建提交
Write-Host ""
Write-Host "💾 创建提交..." -ForegroundColor Cyan
git commit -m $commitMsg
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  提交失败（可能没有新文件需要提交）" -ForegroundColor Yellow
}

# 重命名分支为 main
Write-Host ""
Write-Host "🌿 设置主分支为 main..." -ForegroundColor Cyan
git branch -M main

# 添加远程仓库
Write-Host ""
Write-Host "🔗 连接远程仓库..." -ForegroundColor Cyan
# 先删除已存在的 origin
git remote remove origin 2>$null
git remote add origin $repoUrl
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 添加远程仓库失败" -ForegroundColor Red
    exit 1
}
Write-Host "✅ 远程仓库连接成功" -ForegroundColor Green

# 推送到 GitHub
Write-Host ""
Write-Host "⬆️  推送代码到 GitHub..." -ForegroundColor Cyan
Write-Host "   如果是第一次推送，可能需要输入 GitHub 凭据" -ForegroundColor Gray
Write-Host ""
git push -u origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "❌ 推送失败" -ForegroundColor Red
    Write-Host ""
    Write-Host "💡 可能的原因：" -ForegroundColor Yellow
    Write-Host "   1. GitHub 认证失败 - 需要配置 Personal Access Token" -ForegroundColor Gray
    Write-Host "   2. 仓库不存在 - 请先在 GitHub 创建仓库" -ForegroundColor Gray
    Write-Host "   3. 网络问题 - 检查网络连接" -ForegroundColor Gray
    Write-Host ""
    Write-Host "📚 认证帮助：" -ForegroundColor Yellow
    Write-Host "   访问: https://github.com/settings/tokens" -ForegroundColor Gray
    Write-Host "   创建 Personal Access Token 并使用它作为密码" -ForegroundColor Gray
    exit 1
}

Write-Host ""
Write-Host "🎉 部署成功！" -ForegroundColor Green
Write-Host ""
Write-Host "✅ 代码已成功推送到 GitHub" -ForegroundColor Green
Write-Host "📍 仓库地址: $repoUrl" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 下一步：" -ForegroundColor Yellow
Write-Host "   1. 访问 https://vercel.com" -ForegroundColor Gray
Write-Host "   2. 导入您的 GitHub 仓库" -ForegroundColor Gray
Write-Host "   3. 部署到 Vercel" -ForegroundColor Gray
Write-Host "   4. 绑定域名 evokomoribi.com" -ForegroundColor Gray
Write-Host ""
Write-Host "📖 详细步骤请查看: QUICK-START.md" -ForegroundColor Cyan
Write-Host ""
