import { useTranslation } from 'react-i18next';
import { Award, Users, Globe, TrendingUp } from 'lucide-react';

export function About() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">{t('about.title')}</h1>
          <p className="text-xl max-w-3xl">{t('about.company')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-lg text-gray-700 leading-relaxed">
            {t('about.description')}
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t('about.mission')}</h2>
          <div className="bg-gray-50 rounded-lg p-8 max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 text-center leading-relaxed">
              {t('about.missionText')}
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">{t('about.values')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 text-white rounded-full mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('about.quality')}</h3>
              <p className="text-gray-700">{t('about.qualityText')}</p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 text-white rounded-full mb-4">
                <TrendingUp size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('about.innovation')}</h3>
              <p className="text-gray-700">{t('about.innovationText')}</p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 text-white rounded-full mb-4">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('about.service')}</h3>
              <p className="text-gray-700">{t('about.serviceText')}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-lg p-12 text-center">
          <Globe size={48} className="mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Global Reach</h2>
          <p className="text-lg max-w-2xl mx-auto">
            We serve business partners across the globe, providing comprehensive support in multiple languages
            and ensuring reliable delivery of our premium adult wellness products.
          </p>
        </div>
      </div>
    </div>
  );
}
