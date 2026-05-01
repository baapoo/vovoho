# URL 设计规范 - Evokomoribi B2B 网站

## 语义化 URL 架构

本项目采用**单域名集约化管理模式**，所有产品线均部署在 `evokomoribi.com` 主域之下，通过语义化 URL（Semantic URL）进行区分。

### URL 规范化（Canonicalization）

所有产品页 URL 采用 **小写短横线分隔（kebab-case）** 格式：

```
✅ 正确：https://evokomoribi.com/luxury-g-spot-vibrator
✅ 正确：https://evokomoribi.com/premium-ultra-compact-dual-motor-silicone-vibrator
❌ 错误：/product?id=123
❌ 错误：/products/2728f0f1-392c-4388-a3bb-d7fc46d8dd13
```

### URL 结构

#### 1. 产品详情页
```
格式：/{product-slug}
示例：/vortex-pro-max
     /luxury-silicone-massager
     /waterproof-rechargeable-vibrator
```

#### 2. 产品列表页
```
格式：/products
URL：https://evokomoribi.com/products
```

#### 3. 其他页面
```
/about          - 关于我们
/contact        - 联系我们
/blog           - 博客列表
/blog/:id       - 博客详情
```

## 技术实现

### 1. Slug 生成规则

产品 slug 通过 `slugify()` 函数自动生成：

```typescript
// src/utils/slugify.ts
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')    // 非字母数字替换为连字符
    .replace(/^-+|-+$/g, '')         // 移除首尾连字符
    .replace(/-+/g, '-');             // 多个连字符合并为一个
}
```

### 2. 路由配置

```tsx
// src/app/App.tsx
<Routes>
  <Route path="/" element={<Layout><Home /></Layout>} />
  <Route path="/products" element={<Layout><Products /></Layout>} />
  <Route path="/about" element={<Layout><About /></Layout>} />
  
  {/* 产品详情路由 - 必须放在最后以避免冲突 */}
  <Route path="/:slug" element={<Layout><ProductDetail /></Layout>} />
</Routes>
```

### 3. 产品查找逻辑

```typescript
// ProductDetail.tsx
const loadProduct = async () => {
  const data = await api.get('/products');
  const foundProduct = data.products.find((p: Product) => {
    const productSlug = p.slug || slugify(p.name);
    return productSlug === slug || p.id === slug; // 支持 slug 和 ID
  });
  setProduct(foundProduct || null);
};
```

### 4. 链接生成

```tsx
// Products.tsx & Home.tsx
{products.map((product) => {
  const productSlug = product.slug || slugify(product.name);
  return (
    <Link to={`/${productSlug}`} key={product.id}>
      {product.name}
    </Link>
  );
})}
```

## SEO 优势

### 1. 搜索引擎友好
- ✅ URL 包含关键词，提升相关性
- ✅ 可读性强，用户和搜索引擎都能理解
- ✅ 永久链接稳定，利于索引

### 2. 用户体验
- ✅ URL 即产品描述，易于分享和记忆
- ✅ 短小精悍，适合社交媒体传播
- ✅ 专业形象，符合 B2B 标准

### 3. URL 示例对比

| 类型 | URL 格式 | SEO 得分 |
|------|---------|---------|
| ❌ 旧式 | `/product?id=123` | ⭐ |
| ❌ UUID | `/products/2728f0f1-392c-4388-a3bb-d7fc46d8dd13` | ⭐⭐ |
| ✅ 语义化 | `/premium-ultra-compact-dual-motor-silicone-vibrator` | ⭐⭐⭐⭐⭐ |

## 向后兼容

系统同时支持 UUID 和 slug 访问：

```
✅ https://evokomoribi.com/luxury-vibrator
✅ https://evokomoribi.com/2728f0f1-392c-4388-a3bb-d7fc46d8dd13
```

确保旧链接不会失效，同时新链接更加 SEO 友好。

## 实施日期

**2026-05-01** - 完成 URL 规范化改造

## 相关文件

- `/src/utils/slugify.ts` - Slug 生成工具
- `/src/app/App.tsx` - 路由配置
- `/src/app/pages/ProductDetail.tsx` - 产品详情页
- `/src/app/pages/Products.tsx` - 产品列表页
- `/src/app/pages/Home.tsx` - 首页产品卡片

---

**注意**: 所有现有产品会自动根据产品名称生成 slug，无需手动配置。后台新增产品时可选择性添加自定义 slug。
