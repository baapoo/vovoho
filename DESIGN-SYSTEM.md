# 设计系统 - 欧美 B2B 专业风格

## 配色方案

### 核心理念
专业、可信赖、现代化 - 符合欧美 B2B 审美标准

### 主色调

#### 1. 主色（Primary）
```css
--primary: #0f172a        /* Slate 900 - 深蓝灰色 */
--accent: #3b82f6         /* Blue 600 - 蓝色强调 */
```
- 用途：Logo、标题、重要按钮
- 特点：专业、权威、可信赖

#### 2. 背景色
```css
--background: #f8fafc     /* Slate 50 - 浅灰蓝 */
--card: #ffffff           /* 白色 */
```
- 用途：页面背景、卡片背景
- 特点：清爽、简洁、现代

#### 3. 文字色
```css
--foreground: #1e293b    /* Slate 800 - 深灰 */
--muted-foreground: #64748b /* Slate 500 - 中灰 */
```
- 用途：正文、辅助文字
- 特点：易读性强、对比度适中

#### 4. 边框色
```css
--border: #e2e8f0        /* Slate 200 - 浅灰边框 */
```
- 用途：分隔线、卡片边框
- 特点：柔和、不突兀

### 色彩应用

#### 按钮
```tsx
// 主要操作按钮（CTA）
className="bg-blue-600 text-white hover:bg-blue-700"

// 次要按钮
className="bg-white text-slate-700 border border-slate-200 hover:bg-blue-50"
```

#### 链接
```tsx
// 导航链接
className="text-slate-600 hover:text-blue-600"

// 内容链接
className="text-blue-600 hover:text-blue-700 underline"
```

#### 卡片
```tsx
// 产品卡片
className="bg-white border border-slate-200 hover:shadow-lg hover:border-blue-300"
```

#### 标签/徽章
```tsx
// 分类标签
className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md"
```

## 与传统灰黑色的对比

### 旧配色（Before）
```css
--primary: #030213        /* 纯黑 */
--background: #ffffff     /* 纯白 */
--accent: #e9ebef         /* 灰色 */
```
- 问题：过于单调、缺乏活力、不够现代

### 新配色（After）
```css
--primary: #0f172a        /* 深蓝灰 */
--background: #f8fafc     /* 浅蓝灰 */
--accent: #3b82f6         /* 蓝色 */
```
- 优势：专业但不失活力、符合国际 B2B 标准

## 欧美 B2B 设计特点

### 1. 配色特征
- ✅ 使用蓝色系（代表信任、专业）
- ✅ 灰色调为辅（中性、简洁）
- ✅ 高对比度（易读性）
- ✅ 少用黑色（用深蓝灰替代）

### 2. 参考案例
- Salesforce - 蓝色主导
- IBM - 蓝色 + 灰色
- Microsoft - 蓝色系列
- SAP - 蓝色主色调
- Oracle - 红色（特例）但整体简洁

### 3. 视觉层次
```
标题      → Slate 900 (#0f172a) - 最深
副标题    → Slate 800 (#1e293b)
正文      → Slate 600 (#475569)
辅助文字  → Slate 500 (#64748b)
禁用状态  → Slate 400 (#94a3b8)
```

## 组件配色示例

### Header（导航栏）
```tsx
<header className="bg-white border-b border-slate-200 shadow-sm">
  <nav className="text-slate-600 hover:text-blue-600">
    导航链接
  </nav>
</header>
```

### Footer（页脚）
```tsx
<footer className="bg-slate-900 text-white">
  <a className="text-slate-400 hover:text-blue-400">
    链接
  </a>
</footer>
```

### Product Card（产品卡片）
```tsx
<div className="bg-white border border-slate-200 hover:border-blue-300">
  <h3 className="text-slate-900 group-hover:text-blue-600">
    产品标题
  </h3>
  <p className="text-blue-600 font-medium">
    分类
  </p>
</div>
```

### Button（按钮）
```tsx
// 主要按钮
<button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
  发送询价
</button>

// 过滤按钮（激活）
<button className="bg-blue-600 text-white shadow-sm">
  All Products
</button>

// 过滤按钮（未激活）
<button className="bg-white text-slate-700 border border-slate-200 hover:bg-blue-50">
  Category
</button>
```

## 渐变和阴影

### 阴影（Shadows）
```css
shadow-sm  → 卡片默认阴影
shadow-lg  → 卡片悬停阴影
```

### 无渐变
- 欧美 B2B 风格倾向于扁平设计
- 避免复杂渐变
- 使用简单的 hover 状态过渡

## 无障碍性（Accessibility）

### 对比度标准
- 文字与背景对比度 ≥ 4.5:1 (AA 级)
- 大文字对比度 ≥ 3:1 (AA 级)

### 颜色传达
- 不仅依赖颜色传达信息
- 使用图标、文字辅助

## 实施清单

- [x] 更新 theme.css 核心颜色变量
- [x] 更新 Header 组件配色
- [x] 更新 Footer 组件配色
- [x] 更新 Products 页面配色
- [x] 更新 ProductDetail 页面配色
- [x] 更新 Home 页面配色
- [x] 移除产品详情页"View on Reference Site"链接

## 浏览器兼容性

所有颜色使用标准 HEX 格式和 Tailwind CSS 类名，兼容：
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

**实施日期**: 2026-05-01  
**设计师**: Claude AI  
**批准**: Evokomoribi Team
