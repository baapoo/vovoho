// ==================== COMPLETE EDGE FUNCTION CODE ====================
// 将此文件内容复制到 Supabase Dashboard 部署
// Function Name: make-server-b849c243

import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2.49.8";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// ==================== KV STORE FUNCTIONS ====================
const kvGet = async (key: string): Promise<any> => {
  try {
    const { data, error } = await supabase
      .from("kv_store_b849c243")
      .select("value")
      .eq("key", key)
      .maybeSingle();
    if (error) throw error;
    return data?.value;
  } catch (error: any) {
    console.error(`KV Get error for key ${key}:`, error);
    return null;
  }
};

const kvSet = async (key: string, value: any): Promise<void> => {
  const { error } = await supabase
    .from("kv_store_b849c243")
    .upsert({ key, value });
  if (error) throw error;
};

const kvDel = async (key: string): Promise<void> => {
  const { error } = await supabase
    .from("kv_store_b849c243")
    .delete()
    .eq("key", key);
  if (error) throw error;
};

const kvGetByPrefix = async (prefix: string): Promise<any[]> => {
  try {
    const { data, error } = await supabase
      .from("kv_store_b849c243")
      .select("key, value")
      .like("key", prefix + "%");
    if (error) throw error;
    return data?.map((d) => d.value) ?? [];
  } catch (error: any) {
    console.error(`KV GetByPrefix error for prefix ${prefix}:`, error);
    return [];
  }
};

// Create storage bucket on startup
const bucketName = 'make-b849c243-products';
try {
  const { data: buckets } = await supabase.storage.listBuckets();
  const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
  if (!bucketExists) {
    await supabase.storage.createBucket(bucketName, { public: false });
    console.log('✅ Storage bucket created');
  }
} catch (error) {
  console.error('Storage bucket creation error:', error);
}

// ==================== AUTH MIDDLEWARE ====================
const requireAuth = async (c: any, next: any) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ error: 'Missing authorization header' }, 401);
    }

    const accessToken = authHeader.replace('Bearer ', '');
    if (!accessToken || accessToken === Deno.env.get('SUPABASE_ANON_KEY')) {
      return c.json({ error: 'Invalid token' }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (error || !user) {
      console.error('Auth error:', error);
      return c.json({ error: 'Unauthorized' }, 401);
    }

    c.set('userId', user.id);
    return await next();
  } catch (error: any) {
    console.error('Auth middleware error:', error);
    return c.json({ error: 'Authentication failed' }, 401);
  }
};

// ==================== HEALTH CHECK ====================
app.get("/make-server-b849c243/health", (c) => {
  return c.json({
    status: "ok",
    message: "Evokomoribi API Server is running",
    timestamp: new Date().toISOString()
  });
});

// ==================== AUTH ROUTES ====================
app.post("/make-server-b849c243/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      email_confirm: true,
    });
    if (error) throw error;
    return c.json({ success: true, user: data.user });
  } catch (error: any) {
    console.error('Signup error:', error);
    return c.json({ error: error.message }, 400);
  }
});

// ==================== PRODUCT ROUTES ====================
app.get("/make-server-b849c243/products", async (c) => {
  try {
    const products = await kvGetByPrefix('product:');
    return c.json({ products: products.sort((a, b) => a.order - b.order) });
  } catch (error: any) {
    console.error('Get products error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.get("/make-server-b849c243/products/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const product = await kvGet(`product:${id}`);
    if (!product) {
      return c.json({ error: 'Product not found' }, 404);
    }
    return c.json({ product });
  } catch (error: any) {
    console.error('Get product error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-b849c243/products", requireAuth, async (c) => {
  try {
    const product = await c.req.json();
    const id = crypto.randomUUID();
    const newProduct = { ...product, id };
    await kvSet(`product:${id}`, newProduct);
    return c.json({ success: true, product: newProduct });
  } catch (error: any) {
    console.error('Create product error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.put("/make-server-b849c243/products/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const existing = await kvGet(`product:${id}`);
    if (!existing) {
      return c.json({ error: 'Product not found' }, 404);
    }
    const updated = { ...existing, ...updates, id };
    await kvSet(`product:${id}`, updated);
    return c.json({ success: true, product: updated });
  } catch (error: any) {
    console.error('Update product error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.delete("/make-server-b849c243/products/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    await kvDel(`product:${id}`);
    return c.json({ success: true });
  } catch (error: any) {
    console.error('Delete product error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.post("/make-server-b849c243/products/reorder", requireAuth, async (c) => {
  try {
    const { productIds } = await c.req.json();
    const products = await kvGetByPrefix('product:');
    for (let i = 0; i < productIds.length; i++) {
      const product = products.find((p: any) => p.id === productIds[i]);
      if (product) {
        product.order = i;
        await kvSet(`product:${product.id}`, product);
      }
    }
    return c.json({ success: true });
  } catch (error: any) {
    console.error('Reorder products error:', error);
    return c.json({ error: error.message }, 400);
  }
});

// ==================== CAROUSEL ROUTES ====================
app.get("/make-server-b849c243/carousel", async (c) => {
  try {
    const slides = (await kvGet('carousel:slides')) || [];
    return c.json({ slides });
  } catch (error: any) {
    console.error('Get carousel error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-b849c243/carousel", requireAuth, async (c) => {
  try {
    const { slides } = await c.req.json();
    await kvSet('carousel:slides', slides);
    return c.json({ success: true, slides });
  } catch (error: any) {
    console.error('Update carousel error:', error);
    return c.json({ error: error.message }, 400);
  }
});

// ==================== INQUIRY ROUTES ====================
app.get("/make-server-b849c243/inquiries", requireAuth, async (c) => {
  try {
    const inquiries = await kvGetByPrefix('inquiry:');
    return c.json({
      inquiries: inquiries.sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    });
  } catch (error: any) {
    console.error('Get inquiries error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-b849c243/inquiries", async (c) => {
  try {
    const inquiry = await c.req.json();
    const id = crypto.randomUUID();
    const newInquiry = {
      ...inquiry,
      id,
      createdAt: new Date().toISOString()
    };
    await kvSet(`inquiry:${id}`, newInquiry);
    return c.json({ success: true, inquiry: newInquiry });
  } catch (error: any) {
    console.error('Create inquiry error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.delete("/make-server-b849c243/inquiries/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    await kvDel(`inquiry:${id}`);
    return c.json({ success: true });
  } catch (error: any) {
    console.error('Delete inquiry error:', error);
    return c.json({ error: error.message }, 400);
  }
});

// ==================== BLOG ROUTES ====================
app.get("/make-server-b849c243/blogs", async (c) => {
  try {
    const blogs = await kvGetByPrefix('blog:');
    return c.json({
      blogs: blogs.sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    });
  } catch (error: any) {
    console.error('Get blogs error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.get("/make-server-b849c243/blogs/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const blog = await kvGet(`blog:${id}`);
    if (!blog) {
      return c.json({ error: 'Blog not found' }, 404);
    }
    return c.json({ blog });
  } catch (error: any) {
    console.error('Get blog error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-b849c243/blogs", requireAuth, async (c) => {
  try {
    const blog = await c.req.json();
    const id = crypto.randomUUID();
    const newBlog = {
      ...blog,
      id,
      createdAt: blog.createdAt || new Date().toISOString()
    };
    await kvSet(`blog:${id}`, newBlog);
    return c.json({ success: true, blog: newBlog });
  } catch (error: any) {
    console.error('Create blog error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.put("/make-server-b849c243/blogs/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const existing = await kvGet(`blog:${id}`);
    if (!existing) {
      return c.json({ error: 'Blog not found' }, 404);
    }
    const updated = { ...existing, ...updates, id };
    await kvSet(`blog:${id}`, updated);
    return c.json({ success: true, blog: updated });
  } catch (error: any) {
    console.error('Update blog error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.delete("/make-server-b849c243/blogs/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    await kvDel(`blog:${id}`);
    return c.json({ success: true });
  } catch (error: any) {
    console.error('Delete blog error:', error);
    return c.json({ error: error.message }, 400);
  }
});

// ==================== IMAGE UPLOAD ====================
app.post("/make-server-b849c243/upload", requireAuth, async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return c.json({ error: 'No file provided' }, 400);
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${crypto.randomUUID()}.${fileExt}`;
    const fileBuffer = await file.arrayBuffer();

    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(fileName, fileBuffer, {
        contentType: file.type,
        upsert: false
      });

    if (error) throw error;

    // Generate signed URL (10 year expiry)
    const { data: signedUrlData, error: urlError } = await supabase.storage
      .from(bucketName)
      .createSignedUrl(data.path, 60 * 60 * 24 * 365 * 10);

    if (urlError) throw urlError;

    return c.json({
      success: true,
      url: signedUrlData.signedUrl,
      path: data.path
    });
  } catch (error: any) {
    console.error('Upload error:', error);
    return c.json({ error: error.message }, 500);
  }
});

// Start server
Deno.serve(app.fetch);
