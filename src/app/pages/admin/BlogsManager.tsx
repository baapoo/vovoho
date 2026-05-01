import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Edit, Trash, X } from 'lucide-react';
import { api } from '../../../utils/api';
import { DeploymentNotice } from '../../components/DeploymentNotice';

interface Blog {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  image?: string;
  category?: string;
  createdAt: string;
}

export function BlogsManager() {
  const { t } = useTranslation();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    category: '',
    image: ''
  });

  const token = localStorage.getItem('adminToken') || '';

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      const data = await api.get('/blogs', token);
      setBlogs(data.blogs || []);
      setError('');
    } catch (error: any) {
      console.error('Error loading blogs:', error);
      setError(error.message);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show local preview immediately
    const localUrl = URL.createObjectURL(file);
    setFormData({ ...formData, image: localUrl });

    try {
      const result = await api.uploadImage(file, token);
      setFormData({ ...formData, image: result.url });
      URL.revokeObjectURL(localUrl);
    } catch (error: any) {
      console.error('Error uploading image:', error);
      const errorMsg = error.message || 'Failed to upload image';
      alert(`❌ 上传失败\n\n${errorMsg}\n\n💡 提示：\n1. 确保已在 Supabase 创建管理员账户\n2. 确保 Edge Function 已部署\n3. 检查浏览器控制台查看详细日志`);
      setFormData({ ...formData, image: '' });
      URL.revokeObjectURL(localUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingBlog) {
        await api.put(`/blogs/${editingBlog.id}`, formData, token);
      } else {
        await api.post('/blogs', formData, token);
      }

      setShowModal(false);
      setEditingBlog(null);
      setFormData({ title: '', content: '', excerpt: '', category: '', image: '' });
      loadBlogs();
    } catch (error) {
      console.error('Error saving blog:', error);
      alert('Failed to save blog');
    }
  };

  const handleEdit = (blog: Blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title,
      content: blog.content,
      excerpt: blog.excerpt || '',
      category: blog.category || '',
      image: blog.image || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return;

    try {
      await api.delete(`/blogs/${id}`, token);
      loadBlogs();
    } catch (error) {
      console.error('Error deleting blog:', error);
      alert('Failed to delete blog');
    }
  };

  if (loading) {
    return <div className="text-center py-12">{t('common.loading')}</div>;
  }

  return (
    <div>
      {error && error.includes('Edge Function') && <DeploymentNotice />}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{t('admin.blogs')}</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
        >
          <Plus size={20} />
          Add Blog Post
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <div key={blog.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            {blog.image ? (
              <div className="aspect-video bg-gray-100">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                <span className="text-white text-xl font-bold">evokomoribi</span>
              </div>
            )}
            <div className="p-4">
              {blog.category && (
                <span className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs mb-2">
                  {blog.category}
                </span>
              )}
              <h3 className="font-semibold text-lg mb-2 line-clamp-2">{blog.title}</h3>
              {blog.excerpt && (
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{blog.excerpt}</p>
              )}
              <div className="text-xs text-gray-500 mb-4">
                {new Date(blog.createdAt).toLocaleDateString()}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(blog)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50"
                >
                  <Edit size={16} />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(blog.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-red-600 border border-red-600 rounded hover:bg-red-50"
                >
                  <Trash size={16} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
              <h3 className="text-2xl font-bold">
                {editingBlog ? 'Edit Blog Post' : 'Add Blog Post'}
              </h3>
              <button onClick={() => setShowModal(false)}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Excerpt</label>
                <textarea
                  rows={2}
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Short summary of the blog post"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Content *</label>
                <textarea
                  rows={12}
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">封面图片</label>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/jpg"
                  onChange={handleImageUpload}
                  className="w-full px-4 py-2 border rounded-lg cursor-pointer"
                />
                <p className="text-xs text-gray-500 mt-1">推荐尺寸: 1200x630px，支持 JPG、PNG、WebP 格式</p>
                {formData.image && (
                  <div className="mt-4">
                    <p className="text-sm font-medium mb-2">图片预览</p>
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg border-2 border-gray-200"
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800">
                  {editingBlog ? 'Update' : 'Publish'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
