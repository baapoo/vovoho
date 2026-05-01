import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Trash, X } from 'lucide-react';
import { api } from '../../../utils/api';
import { DeploymentNotice } from '../../components/DeploymentNotice';

interface CarouselSlide {
  id: string;
  image: string;
  title?: string;
  subtitle?: string;
}

export function CarouselManager() {
  const { t } = useTranslation();
  const [slides, setSlides] = useState<CarouselSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', subtitle: '', image: '' });

  const token = localStorage.getItem('adminToken') || '';

  useEffect(() => {
    loadSlides();
  }, []);

  const loadSlides = async () => {
    try {
      const data = await api.get('/carousel', token);
      setSlides(data.slides || []);
      setError('');
    } catch (error: any) {
      console.error('Error loading carousel:', error);
      setError(error.message);
      setSlides([]);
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

    const newSlide = {
      id: Date.now().toString(),
      ...formData
    };

    const newSlides = [...slides, newSlide];

    try {
      await api.post('/carousel', { slides: newSlides }, token);
      setSlides(newSlides);
      setShowModal(false);
      setFormData({ title: '', subtitle: '', image: '' });
    } catch (error) {
      console.error('Error saving carousel:', error);
      alert('Failed to save carousel');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;

    const newSlides = slides.filter(s => s.id !== id);

    try {
      await api.post('/carousel', { slides: newSlides }, token);
      setSlides(newSlides);
    } catch (error) {
      console.error('Error deleting slide:', error);
      alert('Failed to delete slide');
    }
  };

  if (loading) {
    return <div className="text-center py-12">{t('common.loading')}</div>;
  }

  return (
    <div>
      {error && error.includes('Edge Function') && <DeploymentNotice />}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{t('admin.carousel')}</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
        >
          <Plus size={20} />
          Add Slide
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {slides.map((slide) => (
          <div key={slide.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="aspect-video bg-gray-100">
              {slide.image ? (
                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-1">{slide.title || 'No Title'}</h3>
              <p className="text-sm text-gray-600 mb-4">{slide.subtitle || 'No Subtitle'}</p>
              <button
                onClick={() => handleDelete(slide.id)}
                className="flex items-center gap-2 text-red-600 hover:text-red-700"
              >
                <Trash size={18} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full">
            <div className="border-b border-gray-200 p-6 flex justify-between items-center">
              <h3 className="text-2xl font-bold">Add Carousel Slide</h3>
              <button onClick={() => setShowModal(false)}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title (Optional)</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Subtitle (Optional)</label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">轮播图片 *</label>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/jpg"
                  required={!formData.image}
                  onChange={handleImageUpload}
                  className="w-full px-4 py-2 border rounded-lg cursor-pointer"
                />
                <p className="text-xs text-gray-500 mt-1">推荐尺寸: 1920x600px，支持 JPG、PNG、WebP 格式</p>
                {formData.image && (
                  <div className="mt-4">
                    <p className="text-sm font-medium mb-2">图片预览</p>
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-64 object-cover rounded-lg border-2 border-gray-200"
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800">
                  Add Slide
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
