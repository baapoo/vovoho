# 🚀 部署 Supabase Edge Function - 详细指南

## ⚠️ 重要提示

**图片上传功能需要 Edge Function 才能工作！**

如果遇到以下错误：
- ❌ 认证失败
- ❌ 上传失败
- ❌ Failed to fetch

很可能是因为 **Edge Function 未部署**。

---

## 📋 方式一：Supabase Dashboard 手动部署（推荐）

### 步骤 1：登录 Supabase Dashboard

访问：https://supabase.com/dashboard/project/xucochecmnqnfjczkcqt

### 步骤 2：进入 Edge Functions 页面

点击左侧菜单：**Edge Functions**

或直接访问：
```
https://supabase.com/dashboard/project/xucochecmnqnfjczkcqt/functions
```

### 步骤 3：创建新函数

1. 点击 **"Create a new function"** 或 **"New Function"**
2. 填写信息：
   - Function name: `make-server-b849c243`
   - 点击 **"Create function"**

### 步骤 4：粘贴代码

1. 在代码编辑器中，**删除所有默认代码**
2. 复制项目中的 Edge Function 代码
3. 从本地文件 `supabase/functions/server/index.tsx` 复制内容
4. 粘贴到编辑器中

### 步骤 5：部署

1. 点击 **"Deploy"** 或 **"Save"** 按钮
2. 等待部署完成（30-60秒）
3. 看到 ✅ **"Deployed"** 状态

### 步骤 6：验证部署

访问健康检查 URL：
```
https://xucochecmnqnfjczkcqt.supabase.co/functions/v1/make-server-b849c243/health
```

应该看到：
```json
{
  "status": "ok",
  "message": "Evokomoribi API Server is running",
  "timestamp": "2026-04-21T..."
}
```

---

## 📋 方式二：使用 Supabase CLI

### 安装 Supabase CLI

**macOS/Linux:**
```bash
brew install supabase/tap/supabase
```

**或使用 npm:**
```bash
npm install -g supabase
```

**Windows:**
```bash
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase
```

### 登录 Supabase

```bash
supabase login
```

按照提示完成登录。

### 链接项目

```bash
cd /workspaces/default/code
supabase link --project-ref xucochecmnqnfjczkcqt
```

### 部署 Edge Function

```bash
supabase functions deploy make-server-b849c243 --no-verify-jwt
```

等待部署完成。

### 验证部署

```bash
curl https://xucochecmnqnfjczkcqt.supabase.co/functions/v1/make-server-b849c243/health
```

---

## 📋 方式三：使用部署脚本

**运行一键部署脚本:**

```bash
cd /workspaces/default/code
./deploy-edge-function.sh
```

脚本会自动：
1. 检查 Supabase CLI 安装
2. 登录 Supabase
3. 链接项目
4. 部署 Edge Function
5. 验证部署

---

## 🔍 部署后的检查清单

部署完成后，请检查：

- [ ] ✅ 访问健康检查 URL 返回 `"status": "ok"`
- [ ] ✅ Supabase Dashboard 显示函数状态为 "Deployed"
- [ ] ✅ 没有部署错误日志

---

## 🧪 测试部署

### 1. 测试健康检查

```bash
curl https://xucochecmnqnfjczkcqt.supabase.co/functions/v1/make-server-b849c243/health
```

**预期响应:**
```json
{
  "status": "ok",
  "message": "Evokomoribi API Server is running",
  "timestamp": "2026-04-21T10:30:00.000Z"
}
```

### 2. 测试产品列表

```bash
curl https://xucochecmnqnfjczkcqt.supabase.co/functions/v1/make-server-b849c243/products
```

**预期响应:**
```json
{
  "products": []
}
```

### 3. 在网站测试

1. 访问：https://evokomoribi.com
2. 打开浏览器控制台（F12）
3. 查看是否有 API 错误

---

## ❌ 常见问题

### Q1: 部署失败："Function already exists"

**解决方案:**

1. 在 Supabase Dashboard 删除现有函数
2. 重新创建并部署

### Q2: 部署成功但访问返回 404

**可能原因:**

- 函数名称不正确
- URL 路径错误

**检查:**

确保函数名称是：`make-server-b849c243`

### Q3: 部署成功但返回 500 错误

**可能原因:**

- 代码有语法错误
- 环境变量未设置

**检查 Supabase Logs:**

访问：https://supabase.com/dashboard/project/xucochecmnqnfjczkcqt/logs/edge-functions

查看错误日志。

### Q4: 环境变量问题

Edge Function 会自动使用以下环境变量（无需手动设置）：

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

这些由 Supabase 自动提供。

---

## 📊 查看 Edge Function 日志

**访问日志页面:**
```
https://supabase.com/dashboard/project/xucochecmnqnfjczkcqt/logs/edge-functions
```

**或使用 CLI:**
```bash
supabase functions logs make-server-b849c243
```

---

## 🔄 更新 Edge Function

如果修改了代码，需要重新部署：

### 使用 Dashboard:
1. 进入函数编辑页面
2. 粘贴新代码
3. 点击 "Deploy"

### 使用 CLI:
```bash
supabase functions deploy make-server-b849c243 --no-verify-jwt
```

---

## ✅ 部署完成后

**下一步:**

1. **创建管理员账户**（如果还未创建）

   访问 SQL Editor：
   ```
   https://supabase.com/dashboard/project/xucochecmnqnfjczkcqt/sql/new
   ```

   运行：
   ```sql
   SELECT auth.admin_create_user(
     email := 'vollipop001@gmail.com',
     password := 'hqqyes123!',
     email_confirmed := true
   );
   ```

2. **登录后台**

   访问：https://evokomoribi.com/admin/login

   使用：
   - 邮箱：`vollipop001@gmail.com`
   - 密码：`hqqyes123!`

3. **测试图片上传**

   尝试添加产品并上传图片。

---

## 📞 需要帮助？

如果部署过程遇到问题：

1. 查看 Edge Functions 日志
2. 检查浏览器控制台错误
3. 访问健康检查 URL 验证部署状态

---

**最后更新：** 2026-04-21
