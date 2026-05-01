import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2.49.8";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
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

// Initialize Supabase Storage for images
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Create storage bucket on startup
const bucketName = 'make-b849c243-products';
const { data: buckets } = await supabase.storage.listBuckets();
const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
if (!bucketExists) {
  await supabase.storage.createBucket(bucketName, { public: false });
}

// Health check endpoint (no auth required)
app.get("/make-server-b849c243/health", (c) => {
  return c.json({
    status: "ok",
    message: "Evokomoribi API Server is running",
    timestamp: new Date().toISOString()
  });
});

// Auth middleware
const requireAuth = async (c: any, next: any) => {
  const accessToken = c.req.header('Authorization')?.split(' ')[1];
  if (!accessToken || accessToken === Deno.env.get('SUPABASE_ANON_KEY')) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  c.set('userId', user.id);
  await next();
};

// ==================== AUTH ROUTES ====================
app.post("/make-server-b849c243/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      email_confirm: true, // Auto-confirm since email server not configured
    });
    if (error) throw error;
    return c.json({ success: true, user: data.user });
  } catch (error: any) {
    console.log('Signup error:', error);
    return c.json({ error: error.message }, 400);
  }
});

// ==================== PRODUCT ROUTES ====================
app.get("/make-server-b849c243/products", async (c) => {
  try {
    const products = await kv.getByPrefix('product:') || [];
    return c.json({ products: products.sort((a, b) => a.order - b.order) });
  } catch (error: any) {
    console.log('Get products error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.get("/make-server-b849c243/products/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const product = await kv.get(`product:${id}`);
    if (!product) {
      return c.json({ error: 'Product not found' }, 404);
    }
    return c.json({ product });
  } catch (error: any) {
    console.log('Get product error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-b849c243/products", requireAuth, async (c) => {
  try {
    const product = await c.req.json();
    const id = crypto.randomUUID();
    const newProduct = {
      ...product,
      id,
      createdAt: new Date().toISOString(),
      order: product.order || 999
    };
    await kv.set(`product:${id}`, newProduct);
    return c.json({ success: true, product: newProduct });
  } catch (error: any) {
    console.log('Create product error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.put("/make-server-b849c243/products/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const existing = await kv.get(`product:${id}`);
    if (!existing) {
      return c.json({ error: 'Product not found' }, 404);
    }
    const updated = { ...existing, ...updates, id, updatedAt: new Date().toISOString() };
    await kv.set(`product:${id}`, updated);
    return c.json({ success: true, product: updated });
  } catch (error: any) {
    console.log('Update product error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.delete("/make-server-b849c243/products/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`product:${id}`);
    return c.json({ success: true });
  } catch (error: any) {
    console.log('Delete product error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-b849c243/products/reorder", requireAuth, async (c) => {
  try {
    const { productIds } = await c.req.json();
    const products = await kv.getByPrefix('product:');
    for (let i = 0; i < productIds.length; i++) {
      const product = products.find((p: any) => p.id === productIds[i]);
      if (product) {
        product.order = i;
        await kv.set(`product:${product.id}`, product);
      }
    }
    return c.json({ success: true });
  } catch (error: any) {
    console.log('Reorder products error:', error);
    return c.json({ error: error.message }, 400);
  }
});

// ==================== CAROUSEL ROUTES ====================
app.get("/make-server-b849c243/carousel", async (c) => {
  try {
    const slides = await kv.get('carousel:slides') || [];
    return c.json({ slides });
  } catch (error: any) {
    console.log('Get carousel error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-b849c243/carousel", requireAuth, async (c) => {
  try {
    const { slides } = await c.req.json();
    await kv.set('carousel:slides', slides);
    return c.json({ success: true, slides });
  } catch (error: any) {
    console.log('Update carousel error:', error);
    return c.json({ error: error.message }, 400);
  }
});

// ==================== INQUIRY ROUTES ====================
app.get("/make-server-b849c243/inquiries", requireAuth, async (c) => {
  try {
    const inquiries = await kv.getByPrefix('inquiry:') || [];
    return c.json({ inquiries: inquiries.sort((a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )});
  } catch (error: any) {
    console.log('Get inquiries error:', error);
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
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    await kv.set(`inquiry:${id}`, newInquiry);
    return c.json({ success: true, inquiry: newInquiry });
  } catch (error: any) {
    console.log('Create inquiry error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.put("/make-server-b849c243/inquiries/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const existing = await kv.get(`inquiry:${id}`);
    if (!existing) {
      return c.json({ error: 'Inquiry not found' }, 404);
    }
    const updated = { ...existing, ...updates };
    await kv.set(`inquiry:${id}`, updated);
    return c.json({ success: true, inquiry: updated });
  } catch (error: any) {
    console.log('Update inquiry error:', error);
    return c.json({ error: error.message }, 400);
  }
});

// ==================== BLOG ROUTES ====================
app.get("/make-server-b849c243/blogs", async (c) => {
  try {
    const blogs = await kv.getByPrefix('blog:') || [];
    return c.json({ blogs: blogs.sort((a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )});
  } catch (error: any) {
    console.log('Get blogs error:', error);
    return c.json({ error: error.message }, 500);
  }
});

app.get("/make-server-b849c243/blogs/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const blog = await kv.get(`blog:${id}`);
    if (!blog) {
      return c.json({ error: 'Blog not found' }, 404);
    }
    return c.json({ blog });
  } catch (error: any) {
    console.log('Get blog error:', error);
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
      createdAt: new Date().toISOString()
    };
    await kv.set(`blog:${id}`, newBlog);
    return c.json({ success: true, blog: newBlog });
  } catch (error: any) {
    console.log('Create blog error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.put("/make-server-b849c243/blogs/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const existing = await kv.get(`blog:${id}`);
    if (!existing) {
      return c.json({ error: 'Blog not found' }, 404);
    }
    const updated = { ...existing, ...updates, id, updatedAt: new Date().toISOString() };
    await kv.set(`blog:${id}`, updated);
    return c.json({ success: true, blog: updated });
  } catch (error: any) {
    console.log('Update blog error:', error);
    return c.json({ error: error.message }, 400);
  }
});

app.delete("/make-server-b849c243/blogs/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`blog:${id}`);
    return c.json({ success: true });
  } catch (error: any) {
    console.log('Delete blog error:', error);
    return c.json({ error: error.message }, 500);
  }
});

// ==================== IMAGE UPLOAD ROUTES ====================
app.post("/make-server-b849c243/upload", requireAuth, async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    if (!file) {
      return c.json({ error: 'No file provided' }, 400);
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${crypto.randomUUID()}.${fileExt}`;
    const arrayBuffer = await file.arrayBuffer();

    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(fileName, arrayBuffer, {
        contentType: file.type,
        upsert: false
      });

    if (error) throw error;

    const { data: signedData } = await supabase.storage
      .from(bucketName)
      .createSignedUrl(fileName, 315360000); // 10 years

    return c.json({
      success: true,
      url: signedData?.signedUrl,
      path: fileName
    });
  } catch (error: any) {
    console.log('Upload error:', error);
    return c.json({ error: error.message }, 500);
  }
});

Deno.serve(app.fetch);