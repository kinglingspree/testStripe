export class NVPHttp {
  private static async request(url: string, options: RequestInit) {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.text();
  }

  static async get(url: string, headers?: HeadersInit) {
    const data: any = await this.request(url, {
      method: 'GET',
      headers: headers || {},
    });
    return data;
  }

  static async post(url: string, form: any) {
    const data: any = await this.request(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: this.buildRequest(form),
    });

    return data;
  }

  static buildRequest(params: any) {
    const urlencoded = new URLSearchParams();
    for (const key in params) {
      urlencoded.append(key, params[key]);
    }
    return urlencoded;
  }

  static parseQueryString(str: string): { [key: string]: string } {
    const result: { [key: string]: string } = {};
    const pairs = str.split('&');
    for (const pair of pairs) {
      const [key, value] = pair.split('=');
      result[key] = decodeURIComponent(value);
    }
    return result;
  }
}
