import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { api } from '../../utils/api';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { slugify } from '../../utils/slugify';

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  images: string[];
  link?: string;
  slug?: string;
  order: number;
}

interface CarouselSlide {
  id: string;
  image: string;
  title?: string;
  subtitle?: string;
}

export function Home() {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [slides, setSlides] = useState<CarouselSlide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productsData, carouselData] = await Promise.all([
        api.get('/products'),
        api.get('/carousel')
      ]);
      setProducts(productsData.products || []);
      setSlides(carouselData.slides || []);
    } catch (error: any) {
      console.error('Error loading data:', error);
      // Set empty data on error - website will still display with placeholder content
      setProducts([]);
      setSlides([]);
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (slides.length > 0) {
      const timer = setInterval(nextSlide, 5000);
      return () => clearInterval(timer);
    }
  }, [slides.length]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">{t('common.loading')}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {slides.length > 0 ? (
        <div className="relative h-[500px] md:h-[600px] overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {slide.image ? (
                <img
                  src={slide.image}
                  alt={slide.title || 'Carousel'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-gray-800 to-gray-600 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h1 className="text-5xl font-bold mb-4">{slide.title || 'evokomoribi'}</h1>
                    <p className="text-xl">{slide.subtitle || t('hero.subtitle')}</p>
                  </div>
                </div>
              )}
              {slide.title && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                  <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-white mb-2">{slide.title}</h2>
                    {slide.subtitle && <p className="text-xl text-white/90">{slide.subtitle}</p>}
                  </div>
                </div>
              )}
            </div>
          ))}

          {slides.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
              >
                <ChevronRight size={24} />
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="relative h-[500px] bg-gradient-to-r from-gray-900 to-gray-700 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">{t('hero.title')}</h1>
            <p className="text-xl md:text-2xl mb-8">{t('hero.subtitle')}</p>
            <div className="flex gap-4 justify-center">
              <Link
                to="/products"
                className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                {t('hero.viewProducts')}
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors"
              >
                {t('hero.contactUs')}
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900">{t('products.title')}</h2>
          <Link
            to="/products"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors font-medium"
          >
            {t('products.viewAll')}
            <ArrowRight size={20} />
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => {
              const productSlug = product.slug || slugify(product.name);
              return (
              <Link
                key={product.id}
                to={`/${productSlug}`}
                className="group bg-white rounded-lg overflow-hidden shadow-sm border border-slate-200 hover:shadow-lg hover:border-blue-300 transition-all"
              >
                <div className="aspect-square overflow-hidden bg-slate-100">
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                  <p className="text-sm text-blue-600 font-medium">{product.category}</p>
                </div>
              </Link>
            );
            })}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            No products available yet.
          </div>
        )}
      </div>

      <div className="bg-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t('about.title')}</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">{t('about.description')}</p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-sm"
            >
              {t('common.learnMore')}
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
