import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Edit, Trash, GripVertical, X } from 'lucide-react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { api } from '../../../utils/api';
import { DeploymentNotice } from '../../components/DeploymentNotice';

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  images: string[];
  link?: string;
  features?: string[];
  specifications?: Record<string, string>;
  order: number;
}

function DraggableProduct({ product, index, moveProduct, onEdit, onDelete }: any) {
  const [, drag] = useDrag({
    type: 'PRODUCT',
    item: { index }
  });

  const [, drop] = useDrop({
    accept: 'PRODUCT',
    hover: (draggedItem: { index: number }) => {
      if (draggedItem.index !== index) {
        moveProduct(draggedItem.index, index);
        draggedItem.index = index;
      }
    }
  });

  return (
    <div ref={(node) => drag(drop(node))} className="bg-white p-4 rounded-lg shadow-md flex items-center gap-4 cursor-move">
      <GripVertical className="text-gray-400" size={20} />
      {product.images && product.images.length > 0 && (
        <img src={product.images[0]} alt={product.name} className="w-16 h-16 object-cover rounded" />
      )}
      <div className="flex-1">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-600">{product.category}</p>
      </div>
      <div className="flex gap-2">
        <button onClick={() => onEdit(product)} className="p-2 text-blue-600 hover:bg-blue-50 rounded">
          <Edit size={18} />
        </button>
        <button onClick={() => onDelete(product.id)} className="p-2 text-red-600 hover:bg-red-50 rounded">
          <Trash size={18} />
        </button>
      </div>
    </div>
  );
}

export function ProductsManager() {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    link: '',
    features: '',
    images: [] as string[]
  });

  const token = localStorage.getItem('adminToken') || '';

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await api.get('/products', token);
      setProducts(data.products || []);
      setError('');
    } catch (error: any) {
      console.error('Error loading products:', error);
      setError(error.message);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const moveProduct = (fromIndex: number, toIndex: number) => {
    const newProducts = [...products];
    const [moved] = newProducts.splice(fromIndex, 1);
    newProducts.splice(toIndex, 0, moved);
    setProducts(newProducts);
  };

  const saveOrder = async () => {
    try {
      const productIds = products.map(p => p.id);
      await api.post('/products/reorder', { productIds }, token);
      alert('Order saved successfully');
    } catch (error) {
      console.error('Error saving order:', error);
      alert('Failed to save order');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productData = {
        ...formData,
        features: formData.features ? formData.features.split('\n').filter(f => f.trim()) : []
      };

      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, productData, token);
        alert('产品更新成功！');
      } else {
        await api.post('/products', productData, token);
        alert('产品添加成功！');
      }

      setShowModal(false);
      setEditingProduct(null);
      setFormData({ name: '', description: '', category: '', link: '', features: '', images: [] });
      loadProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product');
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || '',
      category: product.category,
      link: product.link || '',
      features: product.features?.join('\n') || '',
      images: product.images || []
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await api.delete(`/products/${id}`, token);
      loadProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Failed to delete product');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    console.log(`开始上传 ${files.length} 张图片...`);

    // Create local preview URLs immediately
    const localUrls = Array.from(files).map(file => {
      const url = URL.createObjectURL(file);
      console.log(`创建预览 URL: ${url}`);
      return url;
    });

    // 立即更新状态显示预览
    setFormData(prev => {
      const newImages = [...prev.images, ...localUrls];
      console.log(`更新 formData.images，当前数量: ${newImages.length}`, newImages);
      return { ...prev, images: newImages };
    });

    setUploading(true);

    try {
      console.log('开始上传到服务器...');
      const uploadPromises = Array.from(files).map((file, idx) => {
        console.log(`上传文件 ${idx + 1}/${files.length}: ${file.name}`);
        return api.uploadImage(file, token);
      });

      const results = await Promise.all(uploadPromises);
      const uploadedUrls = results.map(r => r.url);
      console.log('上传完成，服务器 URLs:', uploadedUrls);

      // Replace local URLs with uploaded URLs
      setFormData(prev => {
        const newImages = prev.images.filter(url => !localUrls.includes(url));
        const finalImages = [...newImages, ...uploadedUrls];
        console.log(`替换为服务器 URL，最终数量: ${finalImages.length}`, finalImages);
        return { ...prev, images: finalImages };
      });

      // Clean up local URLs
      localUrls.forEach(url => URL.revokeObjectURL(url));

      alert(`成功上传 ${files.length} 张图片！`);
    } catch (error: any) {
      console.error('Error uploading images:', error);

      // Show detailed error message
      const errorMsg = error.message || '上传失败，请重试';
      alert(`❌ 上传失败\n\n${errorMsg}\n\n💡 提示：\n1. 确保已在 Supabase 创建管理员账户\n2. 确保 Edge Function 已部署\n3. 检查浏览器控制台查看详细日志`);

      // Remove local URLs on error
      setFormData(prev => {
        const newImages = prev.images.filter(url => !localUrls.includes(url));
        return { ...prev, images: newImages };
      });
      localUrls.forEach(url => URL.revokeObjectURL(url));
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...formData.images];
    newImages.splice(index, 1);
    setFormData({ ...formData, images: newImages });
  };

  if (loading) {
    return <div className="text-center py-12">{t('common.loading')}</div>;
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div>
        {error && error.includes('Edge Function') && <DeploymentNotice />}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{t('admin.products')}</h2>
          <div className="flex gap-2">
            <button
              onClick={saveOrder}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Save Order
            </button>
            <button
              onClick={() => {
                setEditingProduct(null);
                setFormData({ name: '', description: '', category: '', link: '', features: '', images: [] });
                setShowModal(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
            >
              <Plus size={20} />
              {t('admin.addProduct')}
            </button>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-4">{t('admin.dragToReorder')}</p>

        <div className="space-y-2">
          {products.map((product, index) => (
            <DraggableProduct
              key={product.id}
              product={product}
              index={index}
              moveProduct={moveProduct}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
                <h3 className="text-2xl font-bold">
                  {editingProduct ? t('admin.editProduct') : t('admin.addProduct')}
                </h3>
                <button onClick={() => setShowModal(false)}>
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">{t('admin.productName')}</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">{t('admin.productCategory')}</label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">{t('admin.productDescription')}</label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">{t('admin.productLink')}</label>
                  <input
                    type="text"
                    placeholder="/collections/..."
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Features (one per line)</label>
                  <textarea
                    rows={4}
                    value={formData.features}
                    onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">{t('admin.productImages')}</label>
                  <div className="relative">
                    <input
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/jpg"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="w-full px-4 py-2 border rounded-lg cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    ✨ 支持同时选择多张图片上传 | 支持 JPG、PNG、WebP 格式 | 推荐尺寸: 800x800px
                  </p>

                  {uploading && (
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm text-blue-700">⏳ 正在上传图片，请稍候...</p>
                    </div>
                  )}

                  {formData.images.length > 0 && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm font-semibold mb-3 text-gray-700">
                        📸 已上传图片 ({formData.images.length} 张)
                      </p>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {formData.images.map((url, idx) => (
                          <div key={idx} className="relative group aspect-square">
                            <img
                              src={url}
                              alt={`Product ${idx + 1}`}
                              className="w-full h-full object-cover rounded-lg border-2 border-gray-300 group-hover:border-blue-400 transition-all"
                              onError={(e) => {
                                console.error(`图片加载失败: ${url}`);
                                e.currentTarget.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect fill="%23ddd" width="100" height="100"/><text x="50%" y="50%" fill="%23999" text-anchor="middle" dy=".3em">加载失败</text></svg>';
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(idx)}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                              title="删除这张图片"
                            >
                              <X size={16} />
                            </button>
                            <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded font-medium">
                              #{idx + 1}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {formData.images.length === 0 && !uploading && (
                    <div className="mt-3 p-4 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg text-center">
                      <p className="text-sm text-gray-500">📷 还未上传任何图片</p>
                      <p className="text-xs text-gray-400 mt-1">点击上方按钮选择图片</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button type="submit" className="flex-1 bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800">
                    {t('admin.save')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50"
                  >
                    {t('admin.cancel')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DndProvider>
  );
}
