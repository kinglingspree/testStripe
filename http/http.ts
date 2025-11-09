export class Http {
  private static async request<T>(url: string, options: RequestInit): Promise<T> {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json() as Promise<T>;
  }

  static async get<T>(url: string, headers?: HeadersInit): Promise<T> {
    return this.request<T>(url, {
      method: 'GET',
      headers: headers || {},
    });
  }

  static async post<T>(url: string, body: any, headers?: HeadersInit): Promise<T> {
    console.log('post', url, body);
    return this.request<T>(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: JSON.stringify(body),
    });
  }
}

// 使用示例
// import { FetchUtils } from './fetchUtils';

// FetchUtils.post<{ code: string }>('/api/ai/convert', { code, language, variant })
//   .then(data => {
//     setConvertedCode(data.code);
//     setIsDialogOpen(true);
//   })
//   .catch(error => {
//     console.error('Error converting code:', error);
//     alert('Failed to convert code. Please try again.');
//   });
