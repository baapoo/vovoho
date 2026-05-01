import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4">evokomoribi</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-slate-400 hover:text-blue-400 transition-colors">{t('nav.home')}</Link></li>
              <li><Link to="/products" className="text-slate-400 hover:text-blue-400 transition-colors">{t('nav.collections')}</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-blue-400 transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-blue-400 transition-colors">{t('nav.contact')}</Link></li>
              <li><Link to="/warranty" className="text-slate-400 hover:text-blue-400 transition-colors">{t('nav.warranty')}</Link></li>
              <li><Link to="/faq" className="text-slate-400 hover:text-blue-400 transition-colors">{t('nav.faq')}</Link></li>
              <li><Link to="/blog" className="text-slate-400 hover:text-blue-400 transition-colors">{t('nav.blog')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">{t('footer.legal')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/terms" className="text-slate-400 hover:text-blue-400 transition-colors">{t('footer.terms')}</Link></li>
              <li><Link to="/privacy" className="text-slate-400 hover:text-blue-400 transition-colors">{t('footer.privacy')}</Link></li>
              <li><Link to="/shipping" className="text-slate-400 hover:text-blue-400 transition-colors">{t('footer.shipping')}</Link></li>
              <li><Link to="/shipping-policy" className="text-slate-400 hover:text-blue-400 transition-colors">{t('footer.shippingPolicy')}</Link></li>
              <li><Link to="/returns" className="text-slate-400 hover:text-blue-400 transition-colors">{t('footer.returns')}</Link></li>
              <li><Link to="/route-protection" className="text-slate-400 hover:text-blue-400 transition-colors">{t('footer.routeProtection')}</Link></li>
              <li><Link to="/privacy-choices" className="text-slate-400 hover:text-blue-400 transition-colors">{t('footer.privacyChoices')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">{t('contact.title')}</h4>
            <div className="text-sm text-slate-400 space-y-2">
              <p>Jack He (何太全)</p>
              <p>{t('contact.salesManager')}</p>
              <p className="pt-2">📍 No. 158, Changqing South Road, Chang'an Town, Dongguan, Guangdong, China</p>
              <p>📞 +86 131 4328 3592</p>
              <p>WhatsApp: +86 131 4328 3592</p>
              <p>🌐 www.evokomoribi.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
