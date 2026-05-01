# 🚀 快速部署指南 - 绑定 evokomoribi.com

## ⚡ 最快方式（推荐）- 使用 Vercel

### 总耗时：30 分钟
### 成本：免费

---

## 📋 准备清单

- [ ] GitHub 账号
- [ ] evokomoribi.com 域名管理权限
- [ ] Supabase Edge Function 已部署
- [ ] 项目代码已下载到本地

---

## 🎯 5步完成部署

### 第 1 步：上传代码到 GitHub（5分钟）

1. 访问 https://github.com/new
2. 创建仓库：
   - 仓库名：`evokomoribi-website`
   - 类型：Private（私有）
   - 不要勾选任何初始化选项
   - 点击 "Create repository"

3. 在本地项目文件夹运行：
```bash
# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit - Evokomoribi B2B Website"

# 关联远程仓库（替换 YOUR-USERNAME）
git remote add origin https://github.com/YOUR-USERNAME/evokomoribi-website.git

# 推送代码
git branch -M main
git push -u origin main
```

---

### 第 2 步：部署到 Vercel（5分钟）

1. 访问 https://vercel.com
2. 点击 "Sign Up" → 选择 "Continue with GitHub"
3. 授权 GitHub 访问
4. 点击 "Add New" → "Project"
5. 找到 `evokomoribi-website` → 点击 "Import"
6. 配置检查：
   - Framework Preset: **Vite** ✅
   - Root Directory: `./` ✅
   - Build Command: `pnpm build` ✅
   - Output Directory: `dist` ✅
7. 点击 **"Deploy"**
8. 等待 2-3 分钟，部署完成！

📝 记下您的临时 URL：`https://evokomoribi-website.vercel.app`

---

### 第 3 步：绑定域名（2分钟）

1. 在 Vercel 项目页面：
   - 点击 "Settings"
   - 点击左侧 "Domains"
   - 输入：`evokomoribi.com`
   - 点击 "Add"

2. Vercel 会显示需要的 DNS 配置信息

---

### 第 4 步：配置 DNS（10分钟）

#### 方式 A：A 记录（推荐）

登录您的域名管理后台（阿里云/腾讯云/GoDaddy 等），添加以下记录：

**记录 1：主域名**
```
类型：A
主机记录：@
记录值：76.76.21.21
TTL：600（10分钟）
```

**记录 2：www 子域名**
```
类型：CNAME
主机记录：www
记录值：cname.vercel-dns.com
TTL：600（10分钟）
```

#### 方式 B：CNAME 记录（某些域名商不支持根域名 CNAME）

```
类型：CNAME
主机记录：@
记录值：cname.vercel-dns.com
TTL：600（10分钟）
```

---

### 第 5 步：等待生效（5-30分钟）

1. **检查 DNS 传播**
   - 访问：https://www.whatsmydns.net
   - 输入：`evokomoribi.com`
   - 查看全球解析情况

2. **返回 Vercel**
   - Vercel 会自动检测 DNS
   - 看到绿色 ✅ 表示成功
   - SSL 证书自动生成（可能需要几分钟）

3. **访问您的网站**
   - https://evokomoribi.com
   - https://www.evokomoribi.com

---

## ✅ 完成检查

访问以下页面确认一切正常：

- [ ] https://evokomoribi.com（首页）
- [ ] https://evokomoribi.com/products（产品列表）
- [ ] https://evokomoribi.com/about（关于我们）
- [ ] https://evokomoribi.com/contact（联系我们）
- [ ] https://evokomoribi.com/blog（博客）
- [ ] https://evokomoribi.com/admin/login（后台登录）
- [ ] 切换语言测试（右上角地球图标）
- [ ] 移动端访问测试

---

## 🎨 后续操作

### 添加内容

1. 访问 https://evokomoribi.com/admin/login
2. 使用管理员账户登录：
   - 邮箱：vollipop001@gmail.com
   - 密码：hqqyes123!
3. 添加产品、轮播图、博客文章

### 更新网站

当您需要修改网站代码时：

```bash
# 修改代码后
git add .
git commit -m "更新说明"
git push

# Vercel 会自动重新部署（1-2分钟）
```

---

## 🔧 常见 DNS 配置位置

### 阿里云（万网）
1. 登录：https://dns.console.aliyun.com
2. 选择域名 → 解析设置 → 添加记录

### 腾讯云 DNSPod
1. 登录：https://console.dnspod.cn
2. 我的域名 → 选择域名 → 添加记录

### GoDaddy
1. 登录 GoDaddy
2. My Products → DNS
3. 选择域名 → Manage DNS → Add Record

### Cloudflare（推荐，免费 CDN）
1. 登录：https://dash.cloudflare.com
2. Add a Site → 输入 evokomoribi.com
3. 按照指引修改域名服务器
4. 添加 DNS 记录

---

## 🚨 遇到问题？

### 问题 1：DNS 配置后网站无法访问
**原因**：DNS 传播需要时间
**解决**：等待 10-30 分钟，使用 https://www.whatsmydns.net 检查

### 问题 2：显示 "不安全" 或 SSL 错误
**原因**：SSL 证书还在生成中
**解决**：等待 5-10 分钟，Vercel 自动处理

### 问题 3：部署失败
**原因**：可能是构建命令错误
**解决**：检查 Vercel 构建日志，确认使用 `pnpm build`

### 问题 4：后台无法登录
**原因**：Supabase Edge Function 未部署
**解决**：
1. 打开 Figma Make 设置
2. 找到 Supabase
3. 点击 "Deploy Edge Function"

### 问题 5：图片无法上传
**原因**：Supabase Storage 未配置
**解决**：确保 Edge Function 已部署，会自动创建 Storage bucket

---

## 📞 技术支持

如果仍有问题，请检查：
1. ✅ GitHub 代码已成功推送
2. ✅ Vercel 部署成功（无错误）
3. ✅ DNS 记录配置正确
4. ✅ Supabase Edge Function 运行正常

---

## 🎉 恭喜！

完成以上步骤后，您的专业 B2B 网站就成功上线了！

**您的网站地址**：https://evokomoribi.com

现在可以：
- ✅ 向客户展示产品
- ✅ 接收询盘
- ✅ 发布博客文章
- ✅ 支持 8 种语言
- ✅ 全球访问

---

**下一步**：开始添加产品和内容吧！🚀
