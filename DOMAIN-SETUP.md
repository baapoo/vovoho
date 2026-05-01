# 域名绑定指南 - evokomoribi.com

本指南将帮助您将 **evokomoribi.com** 绑定到您的网站。

## 📋 准备工作

在开始之前，确保您已经：
- ✅ 注册了域名 evokomoribi.com
- ✅ 拥有域名的 DNS 管理权限
- ✅ Supabase Edge Function 已部署并正常运行
- ✅ 创建了管理员账户

## 🚀 方案选择

### 方案 A：使用 Vercel 部署（推荐）

Vercel 是最简单且免费的部署方案，特别适合 React 应用。

#### 第一步：导出项目到 GitHub

1. **创建 GitHub 仓库**
   - 访问 https://github.com/new
   - 创建新仓库，例如：`evokomoribi-website`
   - 设置为 Private（私有）

2. **导出 Figma Make 项目代码**
   - 从 Figma Make 下载所有项目文件
   - 或者复制所有代码文件到本地文件夹

3. **上传代码到 GitHub**
   ```bash
   cd your-project-folder
   git init
   git add .
   git commit -m "Initial commit - Evokomoribi website"
   git branch -M main
   git remote add origin https://github.com/your-username/evokomoribi-website.git
   git push -u origin main
   ```

#### 第二步：部署到 Vercel

1. **访问 Vercel**
   - 前往 https://vercel.com
   - 使用 GitHub 账户登录

2. **导入项目**
   - 点击 "Add New" → "Project"
   - 选择您的 GitHub 仓库 `evokomoribi-website`
   - 点击 "Import"

3. **配置项目**
   - Framework Preset: **Vite**
   - Root Directory: `./` (默认)
   - Build Command: `pnpm build` (如果没有自动检测)
   - Output Directory: `dist` (如果没有自动检测)
   - Install Command: `pnpm install`

4. **环境变量**（无需设置，Supabase 信息已硬编码）
   - 点击 "Deploy"
   - 等待部署完成（通常 2-3 分钟）

5. **获取部署 URL**
   - 部署完成后，您会得到一个 URL，例如：
   - `https://evokomoribi-website.vercel.app`

#### 第三步：绑定自定义域名

1. **在 Vercel 中添加域名**
   - 进入项目 Settings → Domains
   - 输入 `evokomoribi.com`
   - 点击 "Add"

2. **配置 DNS 记录**

   Vercel 会要求您添加以下 DNS 记录（在您的域名注册商处配置）：

   **方式 A：使用 A 记录（推荐）**
   ```
   类型: A
   名称: @
   值: 76.76.21.21
   TTL: 自动或 3600
   ```

   **同时添加 www 子域名：**
   ```
   类型: CNAME
   名称: www
   值: cname.vercel-dns.com
   TTL: 自动或 3600
   ```

   **方式 B：使用 CNAME（替代方案）**
   ```
   类型: CNAME
   名称: @
   值: cname.vercel-dns.com
   TTL: 自动或 3600
   ```

3. **验证域名**
   - 返回 Vercel，等待 DNS 传播（可能需要几分钟到 48 小时）
   - Vercel 会自动验证并启用 HTTPS

4. **SSL 证书**
   - Vercel 自动为您的域名提供免费 SSL 证书
   - 网站会自动使用 HTTPS

---

### 方案 B：使用 Netlify 部署

另一个优秀的免费部署平台。

#### 部署步骤

1. **访问 Netlify**
   - 前往 https://www.netlify.com
   - 使用 GitHub 登录

2. **导入项目**
   - 点击 "Add new site" → "Import an existing project"
   - 选择 GitHub 仓库

3. **配置构建**
   - Build command: `pnpm build`
   - Publish directory: `dist`
   - 点击 "Deploy site"

4. **绑定域名**
   - Site settings → Domain management
   - Add custom domain → 输入 `evokomoribi.com`

5. **DNS 配置**
   ```
   类型: A
   名称: @
   值: 75.2.60.5
   ```
   或者使用 Netlify 的 DNS（更简单）

---

### 方案 C：使用自己的服务器

如果您有自己的服务器（VPS、云服务器等）。

#### 部署步骤

1. **构建项目**
   ```bash
   pnpm install
   pnpm build
   ```

2. **上传到服务器**
   - 将 `dist` 目录上传到服务器
   - 放在 web 服务器目录，例如：`/var/www/evokomoribi`

3. **配置 Nginx**
   ```nginx
   server {
       listen 80;
       server_name evokomoribi.com www.evokomoribi.com;
       
       root /var/www/evokomoribi/dist;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
       
       # 启用 gzip 压缩
       gzip on;
       gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript;
   }
   ```

4. **配置 SSL (Let's Encrypt)**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d evokomoribi.com -d www.evokomoribi.com
   ```

5. **DNS 配置**
   ```
   类型: A
   名称: @
   值: 您的服务器 IP
   
   类型: A
   名称: www
   值: 您的服务器 IP
   ```

---

## 🌐 DNS 配置详细说明

### 常见域名注册商配置方法

#### 1. **阿里云（万网）**
   - 登录 https://dns.console.aliyun.com
   - 选择域名 → 解析设置
   - 添加记录：
     - 记录类型：A
     - 主机记录：@
     - 记录值：Vercel/Netlify 提供的 IP
     - TTL：10分钟

#### 2. **腾讯云 DNSPod**
   - 登录 https://console.dnspod.cn
   - 我的域名 → 添加记录
   - 配置同上

#### 3. **GoDaddy**
   - 登录 GoDaddy
   - My Products → DNS
   - 点击域名旁的 DNS
   - 添加 A 记录或 CNAME

#### 4. **Cloudflare**（推荐用于 CDN 加速）
   - 登录 Cloudflare
   - 添加网站 → 输入 evokomoribi.com
   - 更改域名服务器为 Cloudflare 提供的 NS
   - 添加 DNS 记录
   - 启用 SSL/TLS 和 CDN

#### 5. **Namecheap**
   - 登录 Namecheap
   - Domain List → Manage
   - Advanced DNS
   - 添加 A Record 或 CNAME Record

---

## ✅ 验证域名配置

### 检查 DNS 传播
使用以下工具检查 DNS 是否生效：
- https://www.whatsmydns.net
- https://dnschecker.org

输入 `evokomoribi.com`，查看全球 DNS 解析情况。

### 测试网站访问
```bash
# 检查域名解析
ping evokomoribi.com

# 检查 HTTPS
curl -I https://evokomoribi.com
```

---

## 🔒 SSL/HTTPS 配置

### Vercel / Netlify
- ✅ 自动提供免费 SSL 证书
- ✅ 自动续期
- ✅ 无需手动配置

### 自己的服务器
使用 Let's Encrypt 免费证书：
```bash
sudo certbot --nginx -d evokomoribi.com -d www.evokomoribi.com
```

证书自动续期：
```bash
sudo certbot renew --dry-run
```

---

## 📧 邮箱配置（可选）

如果需要企业邮箱 (例如：sales@evokomoribi.com)：

### 使用腾讯企业邮箱（免费）
1. 访问 https://exmail.qq.com
2. 注册企业邮箱
3. 添加 MX 记录：
   ```
   类型: MX
   名称: @
   值: mxbiz1.qq.com
   优先级: 5
   
   类型: MX
   名称: @
   值: mxbiz2.qq.com
   优先级: 10
   ```

### 使用阿里云企业邮箱（免费版）
1. 访问 https://qiye.aliyun.com
2. 类似配置 MX 记录

---

## 🚦 部署后检查清单

完成域名绑定后，检查以下项目：

- [ ] ✅ 访问 https://evokomoribi.com 正常
- [ ] ✅ 访问 https://www.evokomoribi.com 正常
- [ ] ✅ HTTP 自动跳转到 HTTPS
- [ ] ✅ SSL 证书有效（浏览器显示锁图标）
- [ ] ✅ 所有页面路由正常工作
- [ ] ✅ 多语言切换正常
- [ ] ✅ 图片正常加载
- [ ] ✅ 后台管理 /admin/login 可访问
- [ ] ✅ Supabase API 连接正常
- [ ] ✅ 移动端显示正常

---

## 🔧 常见问题

### Q1: DNS 配置后网站无法访问？
**A**: DNS 传播需要时间，通常 10 分钟到 48 小时。可以使用 https://www.whatsmydns.net 检查全球传播情况。

### Q2: 网站显示"不安全"？
**A**: 
- Vercel/Netlify: 等待几分钟，证书自动生成
- 自己服务器: 运行 `sudo certbot --nginx -d evokomoribi.com`

### Q3: www 和非 www 都需要配置吗？
**A**: 建议两个都配置，Vercel/Netlify 会自动重定向到主域名。

### Q4: 使用 Cloudflare 有什么好处？
**A**: 
- 免费 CDN 加速（特别是国际访问）
- 免费 SSL 证书
- DDoS 防护
- 缓存优化

### Q5: 如何设置邮件转发？
**A**: 可以使用 Cloudflare Email Routing（免费）或域名注册商提供的邮件转发服务。

### Q6: 部署后 API 不工作？
**A**: 确保：
1. Supabase Edge Function 已部署
2. `src/utils/api.ts` 中的 projectId 正确
3. 浏览器控制台无 CORS 错误

### Q7: 如何更新网站内容？
**A**: 
1. 在本地修改代码
2. 推送到 GitHub
3. Vercel/Netlify 自动重新部署（通常 1-2 分钟）

---

## 📞 需要帮助？

如果在域名绑定过程中遇到问题：
1. 检查 DNS 配置是否正确
2. 查看部署平台的错误日志
3. 确认 Supabase 连接正常
4. 检查浏览器控制台错误信息

---

## 🎯 推荐配置

**最简单的方案**：
1. 代码上传到 GitHub
2. 使用 Vercel 部署（免费）
3. 在域名注册商添加 A 记录指向 Vercel
4. 等待 DNS 生效，完成！

**总耗时**: 约 30 分钟（不含 DNS 传播时间）

**成本**: 完全免费（Vercel 免费版足够使用）

---

祝您部署顺利！🚀
