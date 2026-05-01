#!/bin/bash

# Evokomoribi B2B Website - GitHub 部署脚本
# 用途：自动化 Git 初始化和推送到 GitHub

echo "🚀 Evokomoribi B2B Website - GitHub 部署工具"
echo "=============================================="
echo ""

# 检查是否已安装 Git
if ! command -v git &> /dev/null; then
    echo "❌ 错误：未检测到 Git"
    echo "请先安装 Git: https://git-scm.com/downloads"
    exit 1
fi

echo "✅ Git 已安装: $(git --version)"
echo ""

# 检查 Git 配置
if ! git config --global user.name &> /dev/null; then
    echo "⚠️  未配置 Git 用户名"
    read -p "请输入您的名字: " git_name
    git config --global user.name "$git_name"
fi

if ! git config --global user.email &> /dev/null; then
    echo "⚠️  未配置 Git 邮箱"
    read -p "请输入您的邮箱: " git_email
    git config --global user.email "$git_email"
fi

echo "✅ Git 配置完成"
echo "   用户名: $(git config --global user.name)"
echo "   邮箱: $(git config --global user.email)"
echo ""

# 获取 GitHub 仓库 URL
echo "📝 请输入您的 GitHub 仓库 URL"
echo "   示例: https://github.com/username/evokomoribi-website.git"
read -p "仓库 URL: " repo_url

if [ -z "$repo_url" ]; then
    echo "❌ 错误：仓库 URL 不能为空"
    exit 1
fi

echo ""
echo "✅ 仓库 URL: $repo_url"
echo ""

# 获取提交信息
read -p "提交信息 (回车使用默认): " commit_msg
if [ -z "$commit_msg" ]; then
    commit_msg="Initial commit - Evokomoribi B2B Website"
fi

echo ""
echo "📦 开始部署流程..."
echo ""

# 检查是否已经是 Git 仓库
if [ -d ".git" ]; then
    echo "⚠️  检测到已存在的 .git 目录"
    read -p "是否删除并重新初始化? (y/n): " reset_git
    if [ "$reset_git" = "y" ]; then
        echo "🗑️  删除现有 .git 目录..."
        rm -rf .git
    else
        echo "ℹ️  使用现有 Git 仓库"
    fi
fi

# 初始化 Git 仓库
if [ ! -d ".git" ]; then
    echo "📁 初始化 Git 仓库..."
    git init
    if [ $? -ne 0 ]; then
        echo "❌ Git 初始化失败"
        exit 1
    fi
    echo "✅ Git 仓库初始化完成"
fi

# 添加所有文件
echo ""
echo "📂 添加文件到 Git..."
git add .
if [ $? -ne 0 ]; then
    echo "❌ 添加文件失败"
    exit 1
fi
echo "✅ 文件添加完成"

# 创建提交
echo ""
echo "💾 创建提交..."
git commit -m "$commit_msg"
if [ $? -ne 0 ]; then
    echo "⚠️  提交失败（可能没有新文件需要提交）"
fi

# 重命名分支为 main
echo ""
echo "🌿 设置主分支为 main..."
git branch -M main

# 添加远程仓库
echo ""
echo "🔗 连接远程仓库..."
# 先删除已存在的 origin
git remote remove origin 2>/dev/null
git remote add origin "$repo_url"
if [ $? -ne 0 ]; then
    echo "❌ 添加远程仓库失败"
    exit 1
fi
echo "✅ 远程仓库连接成功"

# 推送到 GitHub
echo ""
echo "⬆️  推送代码到 GitHub..."
echo "   如果是第一次推送，可能需要输入 GitHub 凭据"
echo ""
git push -u origin main
if [ $? -ne 0 ]; then
    echo ""
    echo "❌ 推送失败"
    echo ""
    echo "💡 可能的原因："
    echo "   1. GitHub 认证失败 - 需要配置 Personal Access Token"
    echo "   2. 仓库不存在 - 请先在 GitHub 创建仓库"
    echo "   3. 网络问题 - 检查网络连接"
    echo ""
    echo "📚 认证帮助："
    echo "   访问: https://github.com/settings/tokens"
    echo "   创建 Personal Access Token 并使用它作为密码"
    exit 1
fi

echo ""
echo "🎉 部署成功！"
echo ""
echo "✅ 代码已成功推送到 GitHub"
echo "📍 仓库地址: $repo_url"
echo ""
echo "📋 下一步："
echo "   1. 访问 https://vercel.com"
echo "   2. 导入您的 GitHub 仓库"
echo "   3. 部署到 Vercel"
echo "   4. 绑定域名 evokomoribi.com"
echo ""
echo "📖 详细步骤请查看: QUICK-START.md"
echo ""
