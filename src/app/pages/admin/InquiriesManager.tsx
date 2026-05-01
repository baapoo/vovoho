import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Calendar, Building, Phone, User } from 'lucide-react';
import { api } from '../../../utils/api';
import { DeploymentNotice } from '../../components/DeploymentNotice';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
  createdAt: string;
  status: 'new' | 'read' | 'replied';
}

export function InquiriesManager() {
  const { t } = useTranslation();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  const token = localStorage.getItem('adminToken') || '';

  useEffect(() => {
    loadInquiries();
  }, []);

  const loadInquiries = async () => {
    try {
      const data = await api.get('/inquiries', token);
      setInquiries(data.inquiries || []);
      setError('');
    } catch (error: any) {
      console.error('Error loading inquiries:', error);
      setError(error.message);
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (inquiry: Inquiry) => {
    if (inquiry.status === 'new') {
      try {
        await api.put(`/inquiries/${inquiry.id}`, { status: 'read' }, token);
        setInquiries(inquiries.map(i =>
          i.id === inquiry.id ? { ...i, status: 'read' } : i
        ));
      } catch (error) {
        console.error('Error updating inquiry:', error);
      }
    }
    setSelectedInquiry(inquiry);
  };

  if (loading) {
    return <div className="text-center py-12">{t('common.loading')}</div>;
  }

  return (
    <div>
      {error && error.includes('Edge Function') && <DeploymentNotice />}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">{t('admin.inquiries')}</h2>
        <p className="text-gray-600 mt-1">Total: {inquiries.length} inquiries</p>
      </div>

      {inquiries.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          {t('admin.noInquiries')}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-2">
            {inquiries.map((inquiry) => (
              <button
                key={inquiry.id}
                onClick={() => markAsRead(inquiry)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
                  selectedInquiry?.id === inquiry.id
                    ? 'border-gray-900 bg-gray-50'
                    : inquiry.status === 'new'
                    ? 'border-blue-200 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span className="font-semibold">{inquiry.name}</span>
                  </div>
                  {inquiry.status === 'new' && (
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                      New
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{inquiry.message}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                  <Calendar size={12} />
                  {new Date(inquiry.createdAt).toLocaleDateString()}
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2">
            {selectedInquiry ? (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    {selectedInquiry.status === 'new' && (
                      <span className="bg-blue-600 text-white text-sm px-3 py-1 rounded-full">
                        New
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Inquiry Details</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b">
                    <User size={20} className="text-gray-600" />
                    <div>
                      <div className="text-sm text-gray-600">Name</div>
                      <div className="font-semibold">{selectedInquiry.name}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pb-3 border-b">
                    <Mail size={20} className="text-gray-600" />
                    <div>
                      <div className="text-sm text-gray-600">Email</div>
                      <a href={`mailto:${selectedInquiry.email}`} className="font-semibold text-blue-600 hover:underline">
                        {selectedInquiry.email}
                      </a>
                    </div>
                  </div>

                  {selectedInquiry.company && (
                    <div className="flex items-center gap-3 pb-3 border-b">
                      <Building size={20} className="text-gray-600" />
                      <div>
                        <div className="text-sm text-gray-600">Company</div>
                        <div className="font-semibold">{selectedInquiry.company}</div>
                      </div>
                    </div>
                  )}

                  {selectedInquiry.phone && (
                    <div className="flex items-center gap-3 pb-3 border-b">
                      <Phone size={20} className="text-gray-600" />
                      <div>
                        <div className="text-sm text-gray-600">Phone</div>
                        <a href={`tel:${selectedInquiry.phone}`} className="font-semibold text-blue-600 hover:underline">
                          {selectedInquiry.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3 pb-3 border-b">
                    <Calendar size={20} className="text-gray-600 mt-1" />
                    <div>
                      <div className="text-sm text-gray-600">Date</div>
                      <div className="font-semibold">{new Date(selectedInquiry.createdAt).toLocaleString()}</div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="text-sm text-gray-600 mb-2">Message</div>
                    <div className="bg-gray-50 p-4 rounded-lg whitespace-pre-wrap">
                      {selectedInquiry.message}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center text-gray-500">
                Select an inquiry to view details
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
