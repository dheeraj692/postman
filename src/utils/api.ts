import { HttpRequest, HttpResponse } from '../types/api';

const PROXY_URL = 'http://localhost:3001/api/proxy';

export async function sendRequest(request: HttpRequest): Promise<HttpResponse> {
  const startTime = performance.now();

  // Prepare query params
  const paramsObj: Record<string, string> = {};
  request.queryParams
    .filter(p => p.enabled && p.key)
    .forEach(p => {
      paramsObj[p.key] = p.value;
    });

  // Prepare headers
  const headersObj: Record<string, string> = {};
  request.headers
    .filter(h => h.enabled && h.key)
    .forEach(h => {
      headersObj[h.key] = h.value;
    });

  // Prepare body
  let bodyContent: any = undefined;
  if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
    if (request.body.type === 'raw') {
      bodyContent = request.body.raw;
      // Set content-type header if not already set
      if (!headersObj['Content-Type']) {
        if (request.body.rawType === 'json') headersObj['Content-Type'] = 'application/json';
      }
    } else if (request.body.type === 'x-www-form-urlencoded') {
      const params = new URLSearchParams();
      request.body.formData
        .filter(f => f.enabled && f.key)
        .forEach(f => params.append(f.key, f.value));
      bodyContent = params.toString();
      headersObj['Content-Type'] = 'application/x-www-form-urlencoded';
    } else if (request.body.type === 'form-data') {
      // Note: Handling FormData via JSON proxy requires special handling.
      // For simplicity in this proxy, we send it as a plain object or skip binary files.
      const formDataObj: Record<string, string> = {};
      request.body.formData
        .filter(f => f.enabled && f.key)
        .forEach(f => {
          formDataObj[f.key] = f.value;
        });
      bodyContent = formDataObj;
    }
  }

  try {
    const response = await fetch(PROXY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        targetUrl: request.url,
        method: request.method,
        headers: headersObj,
        body: bodyContent,
        queryParams: paramsObj,
      }),
    });

    const endTime = performance.now();
    const time = Math.round(endTime - startTime);

    if (!response.ok) {
      throw new Error(`Proxy error: ${response.statusText}`);
    }

    const result = await response.json();

    return {
      status: result.status,
      statusText: result.statusText,
      headers: result.headers,
      data: result.data,
      time: time,
      size: JSON.stringify(result.data).length,
    };
  } catch (error) {
    const endTime = performance.now();
    return {
      status: 0,
      statusText: 'Network Error',
      headers: {},
      data: error instanceof Error ? error.message : 'Unknown error',
      time: Math.round(endTime - startTime),
      size: 0,
    };
  }
}

export function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatTime(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}