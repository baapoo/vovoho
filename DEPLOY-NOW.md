# ⚡ 立即部署 - 3步完成

## 🎯 第一步：创建 GitHub 仓库（2分钟）

1. **访问** https://github.com/new

2. **填写信息**：
   - Repository name: `evokomoribi-website`
   - Description: `Evokomoribi B2B Website`
   - Visibility: **Private**
   - ❌ 不要勾选任何初始化选项

3. **点击** "Create repository"

4. **复制仓库 URL**（在创建后的页面上）：
   ```
   https://github.com/YOUR-USERNAME/evokomoribi-website.git
   ```

---

## 🚀 第二步：运行部署脚本（5分钟）

### 如果您使用 Windows：

打开 PowerShell，进入项目目录，运行：
```powershell
.\deploy-to-github.ps1
```

### 如果您使用 Mac/Linux：

打开终端，进入项目目录，运行：
```bash
chmod +x deploy-to-github.sh
./deploy-to-github.sh
```

### 脚本会询问：

1. **GitHub 仓库 URL**
   - 粘贴刚才复制的 URL

2. **提交信息**（可选）
   - 直接回车使用默认

3. **等待完成**
   - 如果是第一次推送，会要求输入 GitHub 凭据
   - 用户名：您的 GitHub 用户名
   - 密码：使用 Personal Access Token（不是 GitHub 密码）

---

## 🔑 如何获取 Personal Access Token？

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 填写：
   - Note: `Evokomoribi`
   - Expiration: `No expiration`
   - 勾选 `repo`（完整访问）
4. 点击 "Generate token"
5. **复制 token**（只显示一次！保存好）
6. 在 git push 时使用这个 token 作为密码

---

## 🌐 第三步：部署到 Vercel（10分钟）

### 1. 访问 Vercel
https://vercel.com

### 2. 用 GitHub 登录
点击 "Continue with GitHub"

### 3. 导入项目
- 点击 "Add New" → "Project"
- 选择 `evokomoribi-website`
- 点击 "Import"

### 4. 配置检查
确认以下设置（通常自动检测）：
- Framework Preset: **Vite** ✅
- Build Command: `pnpm build` ✅
- Output Directory: `dist` ✅

### 5. 点击 Deploy
等待 2-3 分钟

### 6. 部署成功！
您会得到一个临时 URL，例如：
```
https://evokomoribi-website.vercel.app
```

---

## 🌍 绑定域名 evokomoribi.com

### 在 Vercel 中：

1. 进入项目 Settings → Domains
2. 输入 `evokomoribi.com`
3. 点击 "Add"
4. Vercel 会显示需要的 DNS 配置

### 在域名管理后台：

添加以下 DNS 记录：

**A 记录**：
```
类型: A
主机记录: @
记录值: 76.76.21.21
TTL: 600
```

**CNAME 记录**：
```
类型: CNAME
主机记录: www
记录值: cname.vercel-dns.com
TTL: 600
```

### 等待生效（10-30分钟）

使用 https://www.whatsmydns.net 检查传播状态

---

## ✅ 完成检查

访问以下地址确认：

- [ ] https://evokomoribi.com
- [ ] https://www.evokomoribi.com
- [ ] https://evokomoribi.com/admin/login
- [ ] HTTPS 正常（有锁图标）
- [ ] 多语言切换正常
- [ ] 移动端显示正常

---

## 🎉 恭喜完成！

现在您可以：
1. 登录后台添加产品
2. 设置轮播图
3. 发布博客文章
4. 开始接收客户询盘

**管理员账户**：
- 邮箱：vollipop001@gmail.com
- 密码：hqqyes123!

**后台地址**：
https://evokomoribi.com/admin/login

---

## ❓ 遇到问题？

### 推送失败
- 检查 Personal Access Token 是否正确
- 确认仓库 URL 无误
- 检查网络连接

### 部署失败
- 查看 Vercel 的构建日志
- 确认 package.json 配置正确

### 域名不生效
- 等待 DNS 传播（最多 48 小时）
- 检查 DNS 记录是否正确
- 清除浏览器缓存

---

## 📚 详细文档

- **完整部署指南**: GITHUB-DEPLOY.md
- **域名配置详解**: DOMAIN-SETUP.md
- **项目使用说明**: README.md
- **部署步骤**: DEPLOYMENT.md

---

**预计总耗时**: 20-40 分钟（不含 DNS 传播）
**成本**: 完全免费

祝您部署顺利！🚀
