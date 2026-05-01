# Evokomoribi B2B 专业网站

这是为 Evokomoribi (Dongguan) Technology Co., Ltd. 开发的专业B2B产品展示网站。

## 🚀 快速开始

### 立即部署到 GitHub 和 Vercel

**查看**: [DEPLOY-NOW.md](DEPLOY-NOW.md) - 3步完成，20分钟上线

或者按照以下步骤：

1. **部署到 GitHub**
   ```bash
   # Windows PowerShell
   .\deploy-to-github.ps1
   
   # Mac/Linux
   ./deploy-to-github.sh
   ```

2. **部署到 Vercel**
   - 访问 https://vercel.com
   - 导入 GitHub 仓库
   - 一键部署

3. **绑定域名**
   - 添加 DNS 记录
   - 等待生效

**详细文档**：
- 📖 [部署到 GitHub](GITHUB-DEPLOY.md)
- 🌐 [域名绑定](DOMAIN-SETUP.md)
- ⚡ [快速部署](QUICK-START.md)
- 📋 [使用说明](DEPLOYMENT.md)

---

## 🌟 主要特性

### 前端功能
- ✅ **多语言支持**: 8种语言（英语、葡萄牙语、西班牙语、德语、法语、日语、韩语、阿拉伯语）
- ✅ **响应式设计**: 完美适配桌面和移动设备
- ✅ **产品展示**: 专业的产品列表和详情页
- ✅ **轮播图**: 首页大图轮播展示
- ✅ **询盘表单**: 客户可直接提交询盘
- ✅ **博客系统**: 发布行业资讯和公司动态
- ✅ **SEO优化**: 完整的meta标签和Open Graph支持
- ✅ **政策页面**: Terms, Privacy, Shipping等完整法律页面

### 后台管理系统
- ✅ **产品管理**: 添加、编辑、删除产品
- ✅ **拖拽排序**: 可视化调整产品显示顺序
- ✅ **图片上传**: 支持多图上传到Supabase Storage
- ✅ **轮播图管理**: 管理首页轮播图内容
- ✅ **询盘查看**: 查看和管理客户询盘
- ✅ **博客管理**: 发布和编辑博客文章
- ✅ **权限控制**: 基于Supabase Auth的安全认证

### 技术亮点
- ✅ **完整的前后端分离架构**
- ✅ **Supabase Edge Functions后端**
- ✅ **React Router v7多页面路由**
- ✅ **React DnD拖拽排序**
- ✅ **Tailwind CSS v4现代样式**
- ✅ **TypeScript类型安全**
- ✅ **i18next国际化方案**

## 📁 项目结构

```
/workspaces/default/code/
├── src/
│   ├── app/
│   │   ├── components/         # 公共组件
│   │   │   ├── Header.tsx     # 导航栏（含语言切换）
│   │   │   ├── Footer.tsx     # 页脚
│   │   │   ├── SEO.tsx        # SEO优化组件
│   │   │   └── ImageWithFallback.tsx
│   │   ├── pages/             # 页面组件
│   │   │   ├── Home.tsx       # 首页
│   │   │   ├── Products.tsx   # 产品列表
│   │   │   ├── ProductDetail.tsx  # 产品详情
│   │   │   ├── About.tsx      # 关于我们
│   │   │   ├── Contact.tsx    # 联系我们
│   │   │   ├── Blog.tsx       # 博客列表
│   │   │   ├── PolicyPage.tsx # 政策页面
│   │   │   └── admin/         # 后台管理
│   │   │       ├── Login.tsx
│   │   │       ├── Dashboard.tsx
│   │   │       ├── ProductsManager.tsx
│   │   │       ├── CarouselManager.tsx
│   │   │       ├── InquiriesManager.tsx
│   │   │       └── BlogsManager.tsx
│   │   └── App.tsx            # 主应用和路由配置
│   ├── i18n/                  # 国际化
│   │   ├── config.ts          # i18n配置
│   │   └── locales/           # 8种语言翻译文件
│   │       ├── en.json
│   │       ├── pt.json
│   │       ├── es.json
│   │       ├── de.json
│   │       ├── fr.json
│   │       ├── ja.json
│   │       ├── ko.json
│   │       └── ar.json
│   ├── utils/
│   │   ├── api.ts             # API客户端
│   │   └── supabase-client.ts # Supabase客户端
│   └── styles/
│       ├── theme.css          # 主题样式
│       └── fonts.css          # 字体导入
├── supabase/
│   └── functions/
│       └── server/
│           ├── index.tsx      # Edge Function服务器
│           └── kv_store.tsx   # 数据存储（自动生成）
├── public/
│   └── favicon.svg            # 网站图标
├── DEPLOYMENT.md              # 部署指南
└── README.md                  # 项目说明
```

## 🚀 快速开始

### 1. 部署后端

在 Figma Make 设置页面：
1. 找到 Supabase 选项
2. 点击 "Deploy Edge Function"
3. 等待部署完成

### 2. 创建管理员账户

通过 Supabase 控制台或 API 创建管理员账户（详见 DEPLOYMENT.md）

### 3. 开始使用

- 访问 `/admin/login` 登录后台
- 添加产品和轮播图
- 网站即可正常展示

## 📋 页面路由

### 前台页面
- `/` - 首页
- `/products` - 产品列表
- `/products/:id` - 产品详情
- `/about` - 关于我们
- `/contact` - 联系我们
- `/blog` - 博客列表
- `/terms` - 条款与条件
- `/privacy` - 隐私政策
- `/shipping` - 配送信息
- `/returns` - 退换货政策
- `/faq` - 常见问题
- `/warranty` - 保修信息

### 后台页面
- `/admin/login` - 管理员登录
- `/admin/dashboard/products` - 产品管理
- `/admin/dashboard/carousel` - 轮播图管理
- `/admin/dashboard/inquiries` - 询盘管理
- `/admin/dashboard/blogs` - 博客管理

## 🌍 支持的语言

1. English (英语)
2. Português (葡萄牙语)
3. Español (西班牙语)
4. Deutsch (德语)
5. Français (法语)
6. 日本語 (日语)
7. 한국어 (韩语)
8. العربية (阿拉伯语)

## 📧 联系信息

**Evokomoribi (Dongguan) Technology Co., Ltd.**

- **联系人**: Jack He (何太全) - Sales Manager
- **地址**: No. 158, Changqing South Road, Chang'an Town, Dongguan, Guangdong, China
- **电话/WhatsApp**: +86 131 4328 3592
- **网站**: www.evokomoribi.com
- **主营**: Professional Manufacturer of Adult Wellness & Intimate Products

## 🔧 技术栈

- **前端框架**: React 18 + TypeScript
- **路由**: React Router v7
- **样式**: Tailwind CSS v4
- **国际化**: React i18next
- **状态管理**: React Hooks
- **拖拽**: React DnD
- **图标**: Lucide React
- **后端**: Supabase Edge Functions (Hono)
- **数据库**: Supabase KV Store
- **存储**: Supabase Storage
- **认证**: Supabase Auth

## 📦 核心依赖

```json
{
  "react": "18.3.1",
  "react-router-dom": "^7.14.1",
  "react-i18next": "^17.0.4",
  "i18next": "^26.0.6",
  "@supabase/supabase-js": "^2.104.0",
  "lucide-react": "0.487.0",
  "react-dnd": "16.0.1",
  "react-dnd-html5-backend": "16.0.1",
  "tailwindcss": "4.1.12"
}
```

## 📝 开发说明

### API 调用示例

```typescript
// 获取产品列表
const { products } = await api.get('/products');

// 提交询盘（无需认证）
await api.post('/inquiries', {
  name: 'John Doe',
  email: 'john@example.com',
  message: 'Interested in your products'
});

// 上传图片（需要认证）
const token = localStorage.getItem('adminToken');
const result = await api.uploadImage(file, token);
```

### 多语言使用

```typescript
import { useTranslation } from 'react-i18next';

function Component() {
  const { t, i18n } = useTranslation();

  // 使用翻译
  <h1>{t('nav.home')}</h1>

  // 切换语言
  i18n.changeLanguage('zh');
}
```

## 🎯 特色功能

### 1. 产品链接字段
每个产品可以设置参考网站链接，格式为 `https://www.nsnovelties.com` 后面的路径，例如：`/collections/product-name`

### 2. 拖拽排序
在后台产品管理页面，可以直接拖拽产品卡片来调整顺序，然后点击"Save Order"保存。

### 3. 询盘管理
客户提交的询盘会自动标记为"New"状态，点击查看后会变为"Read"状态，方便管理。

### 4. 轮播图系统
首页轮播图支持：
- 上传自定义图片
- 设置标题和副标题
- 自动5秒切换
- 手动切换按钮

### 5. SEO优化
每个页面都有动态的：
- Title 标签
- Meta Description
- Keywords
- Open Graph 标签
- Twitter Card
- Canonical URL

## 📖 更多文档

详细的部署和使用说明请参考 [DEPLOYMENT.md](DEPLOYMENT.md)

## 🙏 技术支持

如有技术问题，请通过以下方式联系：
- 提交 Issue（如果使用 Git）
- 邮件联系开发团队

---

**版权所有 © 2026 Evokomoribi (Dongguan) Technology Co., Ltd.**
