# 🚀 部署到 GitHub - 完整指南

## 📋 准备工作

### 1. 创建 GitHub 账号
如果还没有 GitHub 账号：
- 访问 https://github.com/signup
- 注册免费账号

### 2. 安装 Git
检查是否已安装：
```bash
git --version
```

如果未安装：
- Windows: https://git-scm.com/download/win
- Mac: `brew install git`
- Linux: `sudo apt-get install git`

### 3. 配置 Git
```bash
git config --global user.name "您的名字"
git config --global user.email "您的邮箱"
```

---

## 🎯 方式一：使用自动化脚本（推荐）

### 步骤 1：创建 GitHub 仓库

1. 访问 https://github.com/new
2. 填写信息：
   - Repository name: `evokomoribi-website`
   - Description: `Evokomoribi B2B Website - Professional Adult Wellness Products`
   - Visibility: **Private** (推荐) 或 Public
   - **不要勾选**任何初始化选项
3. 点击 **"Create repository"**
4. 复制仓库 URL，例如：
   ```
   https://github.com/YOUR-USERNAME/evokomoribi-website.git
   ```

### 步骤 2：运行部署脚本

在项目根目录运行：

#### Windows (PowerShell):
```powershell
./deploy-to-github.ps1
```

#### Mac/Linux:
```bash
chmod +x deploy-to-github.sh
./deploy-to-github.sh
```

### 步骤 3：输入信息

脚本会询问：
1. GitHub 仓库 URL（粘贴您刚才复制的 URL）
2. 提交信息（默认："Initial commit - Evokomoribi B2B Website"）

完成！代码已上传到 GitHub。

---

## 🎯 方式二：手动部署

### 步骤 1：初始化 Git 仓库

在项目根目录运行：
```bash
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 创建第一次提交
git commit -m "Initial commit - Evokomoribi B2B Website"
```

### 步骤 2：连接到 GitHub

```bash
# 关联远程仓库（替换为您的仓库 URL）
git remote add origin https://github.com/YOUR-USERNAME/evokomoribi-website.git

# 重命名主分支为 main
git branch -M main
```

### 步骤 3：推送代码

```bash
# 推送到 GitHub
git push -u origin main
```

如果遇到认证问题，GitHub 会提示您：
1. 使用 Personal Access Token
2. 或者使用 GitHub CLI

---

## 🔑 GitHub 认证

### 方式 A：Personal Access Token（推荐）

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token" → "Generate new token (classic)"
3. 设置：
   - Note: `Evokomoribi Deployment`
   - Expiration: `90 days` 或 `No expiration`
   - 勾选权限：
     - ✅ `repo` (完整访问私有仓库)
     - ✅ `workflow` (如果需要 GitHub Actions)
4. 点击 "Generate token"
5. **复制 token**（只显示一次！）

使用 token：
```bash
# 当 git push 时，用户名输入您的 GitHub 用户名
# 密码输入刚才复制的 token
```

### 方式 B：GitHub CLI

```bash
# 安装 GitHub CLI
# Mac: brew install gh
# Windows: 从 https://cli.github.com 下载

# 登录
gh auth login

# 按照提示完成认证
```

---

## ✅ 验证部署

### 1. 检查 GitHub 仓库

访问您的仓库页面：
```
https://github.com/YOUR-USERNAME/evokomoribi-website
```

应该看到所有文件已上传。

### 2. 检查文件结构

确认以下关键文件存在：
- ✅ `src/` 目录
- ✅ `package.json`
- ✅ `vercel.json`
- ✅ `README.md`
- ✅ `DEPLOYMENT.md`
- ✅ `.gitignore`

---

## 🔄 后续更新代码

当您修改代码后，使用以下命令更新：

```bash
# 查看修改的文件
git status

# 添加所有修改
git add .

# 提交修改
git commit -m "描述您的修改"

# 推送到 GitHub
git push
```

### 快速更新脚本

创建文件 `update.sh`：
```bash
#!/bin/bash
git add .
git commit -m "${1:-Update website}"
git push
```

使用：
```bash
chmod +x update.sh
./update.sh "更新产品页面"
```

---

## 🌟 下一步：部署到 Vercel

代码上传到 GitHub 后，继续以下步骤：

### 1. 访问 Vercel
https://vercel.com

### 2. 导入项目
- 点击 "Add New" → "Project"
- 选择 `evokomoribi-website`
- 点击 "Import"

### 3. 配置项目
- Framework Preset: **Vite**
- Build Command: `pnpm build`
- Output Directory: `dist`
- Install Command: `pnpm install`

### 4. 部署
点击 "Deploy"，等待 2-3 分钟

### 5. 绑定域名
- Settings → Domains
- 添加 `evokomoribi.com`
- 配置 DNS（参见 DOMAIN-SETUP.md）

---

## 📊 GitHub Actions 自动部署（可选）

如果想要推送代码后自动部署到 Vercel，已经为您创建了配置文件：
`.github/workflows/deploy.yml`

### 设置步骤

1. 获取 Vercel Token：
   - 访问 https://vercel.com/account/tokens
   - 创建新 token
   - 复制 token

2. 在 GitHub 仓库设置 Secret：
   - Settings → Secrets and variables → Actions
   - 点击 "New repository secret"
   - 添加：
     - Name: `VERCEL_TOKEN`
     - Value: 粘贴您的 token

3. 推送代码：
   ```bash
   git push
   ```

4. 查看部署状态：
   - Actions 标签页
   - 查看运行状态

---

## 🔍 常见问题

### Q1: git push 失败，提示 "Permission denied"
**解决方案**：
1. 检查 SSH key 配置
2. 或使用 Personal Access Token
3. 或使用 GitHub CLI 认证

### Q2: 文件太大无法推送
**解决方案**：
```bash
# 检查 .gitignore 是否包含 node_modules
cat .gitignore

# 如果 node_modules 被提交了
git rm -r --cached node_modules
git commit -m "Remove node_modules"
git push
```

### Q3: 推送后 Vercel 没有自动部署
**解决方案**：
- 检查 Vercel 项目是否连接到 GitHub
- 检查 GitHub Actions 是否运行成功
- 手动在 Vercel 触发部署

### Q4: 如何删除 Git 历史重新开始？
**解决方案**：
```bash
# 删除 .git 目录
rm -rf .git

# 重新初始化
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git branch -M main
git push -u origin main -f
```

### Q5: 忘记添加某些文件到 .gitignore
**解决方案**：
```bash
# 更新 .gitignore
echo "filename" >> .gitignore

# 从 Git 中移除但保留本地文件
git rm --cached filename

# 提交
git commit -m "Update .gitignore"
git push
```

---

## 📝 Git 基础命令速查

```bash
# 查看状态
git status

# 查看差异
git diff

# 查看提交历史
git log --oneline

# 创建分支
git branch feature-name
git checkout feature-name
# 或者
git checkout -b feature-name

# 合并分支
git checkout main
git merge feature-name

# 撤销修改（未提交）
git checkout -- filename

# 撤销最后一次提交（保留修改）
git reset --soft HEAD~1

# 查看远程仓库
git remote -v

# 拉取最新代码
git pull

# 克隆仓库
git clone https://github.com/YOUR-USERNAME/evokomoribi-website.git
```

---

## 🎉 完成！

完成 GitHub 部署后：
- ✅ 代码已安全备份
- ✅ 团队可以协作
- ✅ 可以追踪所有修改
- ✅ 准备好部署到 Vercel
- ✅ 自动化部署流程

**下一步**：按照 QUICK-START.md 继续部署到 Vercel 并绑定域名 evokomoribi.com

---

## 📞 需要帮助？

如果在部署过程中遇到问题：
1. 检查错误信息
2. 参考 GitHub 文档：https://docs.github.com
3. 检查 .gitignore 配置
4. 确认网络连接正常
5. 尝试使用 GitHub Desktop（图形界面）

---

祝部署顺利！🚀
