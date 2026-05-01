# Evokomoribi B2B Website - Deployment Guide

## 部署说明 (Deployment Instructions)

### 重要提示
**请务必先部署 Supabase Edge Function，然后再测试网站！**

### 第一步：部署 Supabase Edge Function

1. 在 Figma Make 设置页面中找到 **Supabase** 选项
2. 点击 **Deploy Edge Function** 按钮
3. 等待部署完成（通常需要 30-60 秒）
4. 部署成功后，后端API将在以下地址可用：
   ```
   https://xucochecmnqnfjczkcqt.supabase.co/functions/v1/make-server-b849c243
   ```

### 第二步：创建管理员账户

部署完 Edge Function 后，您需要创建管理员账户才能访问后台：

1. 在浏览器中打开 Supabase 项目控制台：
   ```
   https://supabase.com/dashboard/project/xucochecmnqnfjczkcqt
   ```

2. 使用以下方式创建管理员账户：

   **方式 A：通过 SQL Editor**
   - 进入 SQL Editor
   - 运行以下 SQL（替换邮箱和密码）：
   ```sql
   -- 使用 Supabase Auth 创建管理员用户
   SELECT auth.admin_create_user(
     email := 'vollipop001@gmail.com',
     password := 'hqqyes123!',
     email_confirmed := true
   );
   ```

   **方式 B：通过 API 调用**
   - 使用 Postman 或 curl 调用注册端点：
   ```bash
   curl -X POST https://xucochecmnqnfjczkcqt.supabase.co/functions/v1/make-server-b849c243/signup \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer <SUPABASE_ANON_KEY>" \
     -d '{
       "email": "vollipop001@gmail.com",
       "password": "hqqyes123!",
       "name": "Admin"
     }'
   ```

### 第三步：访问网站

网站现在可以正常访问了！

- **前端网站**: 在 Figma Make 预览窗口中查看
- **后台管理**: 访问 `/admin/login` 并使用刚创建的管理员账户登录

### 管理后台功能

登录后台后，您可以：

1. **产品管理** (`/admin/dashboard/products`)
   - 添加、编辑、删除产品
   - 上传产品图片
   - 拖拽排序产品显示顺序

2. **轮播图管理** (`/admin/dashboard/carousel`)
   - 管理首页轮播图
   - 上传轮播图片
   - 设置标题和副标题

3. **询盘管理** (`/admin/dashboard/inquiries`)
   - 查看客户提交的询盘表单
   - 标记已读/未读状态

4. **博客管理** (`/admin/dashboard/blogs`)
   - 发布博客文章
   - 上传文章配图
   - 分类管理

### 多语言支持

网站支持以下 8 种语言：
- 英语 (English)
- 葡萄牙语 (Português)
- 西班牙语 (Español)
- 德语 (Deutsch)
- 法语 (Français)
- 日语 (日本語)
- 韩语 (한국어)
- 阿拉伯语 (العربية)

语言切换器位于导航栏右侧。

### 技术架构

#### 前端
- React 18 + TypeScript
- React Router v7 (多页面路由)
- React i18next (多语言)
- Tailwind CSS v4 (样式)
- Lucide React (图标)
- React DnD (拖拽排序)

#### 后端
- Supabase Edge Functions (Hono服务器)
- Supabase Storage (图片存储)
- Supabase Auth (用户认证)
- Key-Value Store (数据存储)

#### API 端点

所有 API 端点都以 `/make-server-b849c243` 为前缀：

**产品相关**
- GET `/products` - 获取所有产品
- GET `/products/:id` - 获取单个产品
- POST `/products` - 创建产品（需要认证）
- PUT `/products/:id` - 更新产品（需要认证）
- DELETE `/products/:id` - 删除产品（需要认证）
- POST `/products/reorder` - 重新排序产品（需要认证）

**轮播图相关**
- GET `/carousel` - 获取轮播图
- POST `/carousel` - 更新轮播图（需要认证）

**询盘相关**
- GET `/inquiries` - 获取所有询盘（需要认证）
- POST `/inquiries` - 提交询盘
- PUT `/inquiries/:id` - 更新询盘状态（需要认证）

**博客相关**
- GET `/blogs` - 获取所有博客
- GET `/blogs/:id` - 获取单个博客
- POST `/blogs` - 创建博客（需要认证）
- PUT `/blogs/:id` - 更新博客（需要认证）
- DELETE `/blogs/:id` - 删除博客（需要认证）

**上传相关**
- POST `/upload` - 上传图片（需要认证）

**认证相关**
- POST `/signup` - 创建管理员账户

### 常见问题

**Q: 无法登录后台？**
A: 请确保已经通过 Supabase 控制台或 API 创建了管理员账户。

**Q: 图片上传失败？**
A: 确保 Edge Function 已正确部署，并且 Supabase Storage bucket 已创建。

**Q: 产品不显示？**
A: 请先在后台管理系统中添加产品。

**Q: 询盘表单提交失败？**
A: 检查浏览器控制台的错误信息，确保 API 端点可访问。

### 部署到 Vercel（可选）

如果需要部署到自定义域名，可以使用 Vercel：

1. 连接 GitHub 仓库到 Vercel
2. 设置环境变量（如果需要）
3. 部署即可

**注意**: Supabase Edge Function 需要单独保持运行，不受前端部署影响。

### SEO 优化

网站已包含以下 SEO 优化：
- 动态 meta 标签（title, description, keywords）
- Open Graph 标签（社交媒体分享）
- Twitter Card 标签
- Canonical URL
- 语义化 HTML
- 响应式设计
- 快速加载优化

### 联系信息

网站显示的联系信息：
- **公司名**: Evokomoribi (Dongguan) Technology Co., Ltd.
- **联系人**: Jack He (何太全) - Sales Manager
- **地址**: No. 158, Changqing South Road, Chang'an Town, Dongguan, Guangdong, China
- **电话/WhatsApp**: +86 131 4328 3592
- **网站**: www.evokomoribi.com

### 下一步

1. ✅ 部署 Supabase Edge Function
2. ✅ 创建管理员账户
3. ✅ 登录后台管理系统
4. ✅ 添加产品和轮播图
5. ✅ 测试所有功能
6. ✅ 设置自定义域名（可选）

祝您使用愉快！🎉
