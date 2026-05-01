import { projectId, publicAnonKey } from '../../utils/supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-b849c243`;

async function fetchWithErrorHandling(url: string, options: RequestInit) {
  try {
    const response = await fetch(url, options);

    // Check if response is JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const data = await response.json();

      if (!response.ok) {
        console.error(`API error:`, data.error || data);
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } else {
      // Non-JSON response, likely an error from Supabase
      const text = await response.text();
      console.error('Non-JSON response:', text);
      throw new Error('Edge Function not deployed or not responding correctly');
    }
  } catch (error: any) {
    if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
      console.error('Network error - Edge Function may not be deployed');
      throw new Error('Unable to connect to server. Please ensure Supabase Edge Function is deployed.');
    }
    throw error;
  }
}

export const api = {
  async get(endpoint: string, token?: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token || publicAnonKey}`
    };

    return await fetchWithErrorHandling(`${BASE_URL}${endpoint}`, { headers });
  },

  async post(endpoint: string, body: any, token?: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token || publicAnonKey}`
    };

    return await fetchWithErrorHandling(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    });
  },

  async put(endpoint: string, body: any, token?: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token || publicAnonKey}`
    };

    return await fetchWithErrorHandling(`${BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(body)
    });
  },

  async delete(endpoint: string, token?: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token || publicAnonKey}`
    };

    return await fetchWithErrorHandling(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers
    });
  },

  async uploadImage(file: File, token: string) {
    console.log(`📤 开始上传图片: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`);

    const formData = new FormData();
    formData.append('file', file);

    try {
      console.log(`🔗 上传 URL: ${BASE_URL}/upload`);
      console.log(`🔑 使用 Token: ${token ? token.substring(0, 20) + '...' : 'NONE'}`);

      const response = await fetch(`${BASE_URL}/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      console.log(`📡 响应状态: ${response.status} ${response.statusText}`);

      const contentType = response.headers.get('content-type');
      console.log(`📋 Content-Type: ${contentType}`);

      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        console.log(`📦 响应数据:`, data);

        if (!response.ok) {
          console.error('❌ 上传失败:', data.error);

          // 提供更详细的错误信息
          let errorMessage = data.error || 'Upload failed';
          if (response.status === 401) {
            errorMessage = '🔒 认证失败：请确保已登录管理员账户';
          } else if (response.status === 400) {
            errorMessage = `📁 文件错误：${data.error}`;
          } else if (response.status === 500) {
            errorMessage = `⚙️ 服务器错误：${data.error}`;
          }

          throw new Error(errorMessage);
        }

        console.log('✅ 上传成功!', data.url);
        return data;
      } else {
        const text = await response.text();
        console.error('❌ 非 JSON 响应:', text);
        throw new Error('🚫 Edge Function 未部署或未正确响应。请在 Figma Make 设置中部署 Supabase Edge Function。');
      }
    } catch (error: any) {
      console.error('❌ 上传异常:', error);

      if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
        throw new Error('🌐 无法连接到服务器。\n\n可能原因：\n1. Supabase Edge Function 未部署\n2. 网络连接问题\n\n请在 Figma Make 设置中部署 Edge Function。');
      }
      throw error;
    }
  }
};
