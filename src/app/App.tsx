import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n/config';
import { SEO } from './components/SEO';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Blog } from './pages/Blog';
import { PolicyPage } from './pages/PolicyPage';
import { AdminLogin } from './pages/admin/Login';
import { AdminDashboard } from './pages/admin/Dashboard';
import { ProductsManager } from './pages/admin/ProductsManager';
import { CarouselManager } from './pages/admin/CarouselManager';
import { InquiriesManager } from './pages/admin/InquiriesManager';
import { BlogsManager } from './pages/admin/BlogsManager';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/products" element={<Layout><Products /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          <Route path="/blog" element={<Layout><Blog /></Layout>} />
          <Route path="/blog/:id" element={<Layout><Blog /></Layout>} />

          <Route path="/terms" element={<Layout><PolicyPage /></Layout>} />
          <Route path="/privacy" element={<Layout><PolicyPage /></Layout>} />
          <Route path="/shipping" element={<Layout><PolicyPage /></Layout>} />
          <Route path="/shipping-policy" element={<Layout><PolicyPage /></Layout>} />
          <Route path="/returns" element={<Layout><PolicyPage /></Layout>} />
          <Route path="/route-protection" element={<Layout><PolicyPage /></Layout>} />
          <Route path="/privacy-choices" element={<Layout><PolicyPage /></Layout>} />
          <Route path="/faq" element={<Layout><PolicyPage /></Layout>} />
          <Route path="/warranty" element={<Layout><PolicyPage /></Layout>} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />}>
            <Route index element={<ProductsManager />} />
            <Route path="products" element={<ProductsManager />} />
            <Route path="carousel" element={<CarouselManager />} />
            <Route path="inquiries" element={<InquiriesManager />} />
            <Route path="blogs" element={<BlogsManager />} />
          </Route>

          {/* Product detail routes - must be last to avoid conflicts */}
          <Route path="/:slug" element={<Layout><ProductDetail /></Layout>} />
        </Routes>
      </Router>
    </I18nextProvider>
  );
}
