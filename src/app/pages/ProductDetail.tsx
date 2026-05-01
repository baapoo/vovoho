import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Send } from 'lucide-react';
import { api } from '../../utils/api';
import { slugify } from '../../utils/slugify';

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  images: string[];
  link?: string;
  slug?: string;
  features?: string[];
  specifications?: Record<string, string>;
}

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (slug) {
      loadProduct();
    }
  }, [slug]);

  const loadProduct = async () => {
    try {
      // Try to find product by slug
      const data = await api.get('/products');
      const foundProduct = data.products.find((p: Product) => {
        const productSlug = p.slug || slugify(p.name);
        return productSlug === slug || p.id === slug;
      });
      setProduct(foundProduct || null);
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">{t('common.loading')}</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-500">Product not found</div>
      </div>
    );
  }

  const images = product.images || [];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-8 font-medium transition-colors"
        >
          <ChevronLeft size={20} />
          Back to Products
        </Link>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            <div>
              {images.length > 0 ? (
                <div>
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                    <img
                      src={images[currentImage]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {images.length > 1 && (
                    <div className="grid grid-cols-4 gap-2">
                      {images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImage(idx)}
                          className={`aspect-square rounded-lg overflow-hidden border-2 ${
                            idx === currentImage ? 'border-gray-900' : 'border-transparent'
                          }`}
                        >
                          <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                  No Image Available
                </div>
              )}
            </div>

            <div>
              <div className="mb-2">
                <span className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-sm font-medium">
                  {product.category}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-4">{product.name}</h1>
              {product.description && (
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">{product.description}</p>
              )}

              {product.features && product.features.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-slate-900 mb-3">{t('products.features')}</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700">
                    {product.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              {product.specifications && Object.keys(product.specifications).length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-slate-900 mb-3">{t('products.specifications')}</h2>
                  <div className="space-y-2">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between border-b border-slate-200 py-2">
                        <span className="font-medium text-slate-700">{key}</span>
                        <span className="text-slate-600">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-sm"
              >
                <Send size={20} />
                {t('products.sendInquiry')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
