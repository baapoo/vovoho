# 故障排除指南 - Evokomoribi 网站

## 🚨 图片上传失败

### 问题现象
上传图片时显示"上传失败，请重试"错误消息。

### 可能原因及解决方案

#### ✅ 原因 1：Supabase Edge Function 未部署

**症状**：
- 错误提示："Edge Function 未部署或未正确响应"
- 浏览器控制台显示："Failed to fetch"

**解决方案**：

1. **在 Figma Make 中部署 Edge Function**
   - 打开 Figma Make 设置页面
   - 找到 "Supabase" 选项
   - 点击 **"Deploy Edge Function"** 按钮
   - 等待部署完成（30-60秒）

2. **验证部署成功**
   ```bash
   # 访问健康检查端点
   curl https://xucochecmnqnfjczkcqt.supabase.co/functions/v1/make-server-b849c243/health
   ```
   
   应该返回：
   ```json
   {
     "status": "ok",
     "message": "Evokomoribi API Server is running",
     "timestamp": "2026-04-21T..."
   }
   ```

---

#### ✅ 原因 2：管理员账户未创建或未登录

**症状**：
- 错误提示："🔒 认证失败：请确保已登录管理员账户"
- HTTP 状态码：401 Unauthorized

**解决方案**：

1. **创建管理员账户**（如果还未创建）

   访问 Supabase SQL Editor：
   ```
   https://supabase.com/dashboard/project/xucochecmnqnfjczkcqt/sql/new
   ```

   运行以下 SQL：
   ```sql
   SELECT auth.admin_create_user(
     email := 'vollipop001@gmail.com',
     password := 'hqqyes123!',
     email_confirmed := true
   );
   ```

2. **重新登录**

   - 访问：https://evokomoribi.com/admin/login
   - 输入邮箱：`vollipop001@gmail.com`
   - 输入密码：`hqqyes123!`
   - 点击登录

3. **验证登录状态**

   - 打开浏览器控制台（F12）
   - 输入：`localStorage.getItem('adminToken')`
   - 应该返回一个长字符串（JWT token）

---

#### ✅ 原因 3：Storage Bucket 权限问题

**症状**：
- 错误提示："⚙️ 服务器错误：..."
- HTTP 状态码：500

**解决方案**：

1. **检查 Bucket 是否存在**
   
   访问 Supabase Storage：
   ```
   https://supabase.com/dashboard/project/xucochecmnqnfjczkcqt/storage/buckets
   ```

   查看是否存在名为 `make-b849c243-products` 的 bucket。

2. **如果 Bucket 不存在**

   Edge Function 会在启动时自动创建。重新部署 Edge Function 即可。

3. **如果 Bucket 存在但上传失败**

   检查 Supabase 项目配额：
   - 访问 Project Settings → Usage
   - 查看 Storage 使用量是否超限

---

#### ✅ 原因 4：文件格式或大小问题

**症状**：
- 错误提示："📁 文件错误：..."
- HTTP 状态码：400

**解决方案**：

1. **检查文件格式**
   - 支持格式：JPG、PNG、WebP
   - 文件扩展名必须是：.jpg、.jpeg、.png、.webp

2. **检查文件大小**
   - Supabase 免费版限制：单文件最大 50MB
   - 推荐大小：每张图片 < 5MB
   - 如果图片过大，使用工具压缩（如 TinyPNG、Squoosh）

---

## 🔍 调试步骤

### 1. 打开浏览器控制台

- Chrome/Edge：按 `F12` 或 `Ctrl+Shift+I`
- Safari：`Cmd+Option+I`
- Firefox：`F12`

### 2. 查看详细日志

上传图片时，控制台会显示详细日志：

```
📤 开始上传图片: product1.jpg (450.23 KB)
🔗 上传 URL: https://xucochecmnqnfjczkcqt.supabase.co/functions/v1/make-server-b849c243/upload
🔑 使用 Token: eyJhbGciOiJIUzI1NiIs...
📡 响应状态: 200 OK
📋 Content-Type: application/json
📦 响应数据: { success: true, url: "...", path: "..." }
✅ 上传成功! https://...
```

### 3. 检查错误信息

如果上传失败，会显示：

```
❌ 上传失败: 🔒 认证失败：请确保已登录管理员账户
```

根据错误信息，参考上面的"可能原因及解决方案"。

---

## 📋 快速检查清单

上传图片前，请确认：

- [ ] ✅ Supabase Edge Function 已部署
- [ ] ✅ 已创建管理员账户
- [ ] ✅ 已登录管理员后台
- [ ] ✅ 浏览器控制台没有报错
- [ ] ✅ 图片格式正确（JPG/PNG/WebP）
- [ ] ✅ 图片大小合理（< 5MB）
- [ ] ✅ 网络连接正常

---

## 🧪 测试上传功能

### 手动测试 API

使用 curl 测试上传端点：

```bash
# 1. 获取管理员 Token（从浏览器控制台）
TOKEN="your-admin-token-here"

# 2. 测试上传
curl -X POST \
  https://xucochecmnqnfjczkcqt.supabase.co/functions/v1/make-server-b849c243/upload \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@/path/to/your/image.jpg"
```

成功响应：
```json
{
  "success": true,
  "url": "https://xucochecmnqnfjczkcqt.supabase.co/storage/v1/object/sign/make-b849c243-products/...",
  "path": "12345678-1234-1234-1234-123456789abc.jpg"
}
```

---

## 🆘 仍然无法解决？

### 收集信息

请提供以下信息以便诊断：

1. **浏览器控制台完整日志**（F12 → Console 标签页）
2. **错误截图**
3. **正在上传的图片信息**：
   - 文件名
   - 文件格式
   - 文件大小

### 检查 Supabase 日志

访问 Supabase Logs：
```
https://supabase.com/dashboard/project/xucochecmnqnfjczkcqt/logs/edge-functions
```

查看是否有错误日志。

---

## 📞 联系支持

如果以上步骤都无法解决问题：

1. 在 GitHub 仓库提交 Issue
2. 附上控制台日志和错误截图
3. 描述已尝试的解决步骤

---

**最后更新**：2026-04-21
