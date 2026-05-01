#!/bin/bash

echo "🚀 Evokomoribi - Supabase Edge Function 部署脚本"
echo "=================================================="
echo ""

# Supabase 项目信息
PROJECT_ID="xucochecmnqnfjczkcqt"
PROJECT_URL="https://${PROJECT_ID}.supabase.co"

echo "📋 项目信息:"
echo "   Project ID: $PROJECT_ID"
echo "   Project URL: $PROJECT_URL"
echo ""

# 检查 Supabase CLI
echo "🔍 检查 Supabase CLI..."
if ! command -v supabase &> /dev/null; then
    echo "❌ Supabase CLI 未安装"
    echo ""
    echo "📥 安装 Supabase CLI:"
    echo ""
    echo "macOS/Linux:"
    echo "  brew install supabase/tap/supabase"
    echo ""
    echo "或者使用 npm:"
    echo "  npm install -g supabase"
    echo ""
    echo "Windows:"
    echo "  scoop bucket add supabase https://github.com/supabase/scoop-bucket.git"
    echo "  scoop install supabase"
    echo ""
    echo "安装后重新运行此脚本。"
    exit 1
fi

echo "✅ Supabase CLI 已安装: $(supabase --version)"
echo ""

# 检查登录状态
echo "🔑 检查登录状态..."
if ! supabase projects list &> /dev/null; then
    echo "⚠️  未登录 Supabase"
    echo ""
    echo "请先登录:"
    echo "  supabase login"
    echo ""
    read -p "是否现在登录? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        supabase login
    else
        echo "❌ 取消部署"
        exit 1
    fi
fi

echo "✅ 已登录 Supabase"
echo ""

# 链接项目
echo "🔗 链接到项目 $PROJECT_ID..."
supabase link --project-ref $PROJECT_ID

if [ $? -ne 0 ]; then
    echo "❌ 链接项目失败"
    echo ""
    echo "💡 请确保:"
    echo "   1. 项目 ID 正确: $PROJECT_ID"
    echo "   2. 您有该项目的访问权限"
    echo "   3. 已在 Supabase 登录"
    exit 1
fi

echo "✅ 项目链接成功"
echo ""

# 部署 Edge Function
echo "📤 部署 Edge Function..."
echo ""

supabase functions deploy make-server-b849c243 \
  --project-ref $PROJECT_ID \
  --no-verify-jwt

if [ $? -ne 0 ]; then
    echo "❌ 部署失败"
    echo ""
    echo "💡 常见问题:"
    echo "   1. 检查 supabase/functions/server/ 目录是否存在"
    echo "   2. 检查函数代码是否有语法错误"
    echo "   3. 检查网络连接"
    exit 1
fi

echo ""
echo "✅ 部署成功！"
echo ""

# 测试 Edge Function
echo "🧪 测试 Edge Function..."
HEALTH_URL="${PROJECT_URL}/functions/v1/make-server-b849c243/health"

echo "   URL: $HEALTH_URL"
echo ""

RESPONSE=$(curl -s "$HEALTH_URL")

if echo "$RESPONSE" | grep -q "ok"; then
    echo "✅ Edge Function 运行正常！"
    echo ""
    echo "响应: $RESPONSE"
else
    echo "⚠️  Edge Function 可能未正常运行"
    echo ""
    echo "响应: $RESPONSE"
fi

echo ""
echo "=================================================="
echo "🎉 部署完成！"
echo ""
echo "📋 下一步:"
echo "   1. 访问后台: https://evokomoribi.com/admin/login"
echo "   2. 使用账户登录: vollipop001@gmail.com"
echo "   3. 尝试上传图片"
echo ""
echo "🔗 Edge Function URL:"
echo "   $PROJECT_URL/functions/v1/make-server-b849c243"
echo ""
