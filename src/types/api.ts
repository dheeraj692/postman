export interface HttpRequest {
  id: string;
  method: HttpMethod;
  url: string;
  headers: Header[];
  queryParams: QueryParam[];
  body: RequestBody;
  timestamp: number;
}

export type HttpMethod = 
  | 'GET' 
  | 'POST' 
  | 'PUT' 
  | 'PATCH' 
  | 'DELETE' 
  | 'HEAD' 
  | 'OPTIONS';

export interface Header {
  key: string;
  value: string;
  enabled: boolean;
}

export interface QueryParam {
  key: string;
  value: string;
  enabled: boolean;
}

export interface RequestBody {
  type: 'none' | 'form-data' | 'x-www-form-urlencoded' | 'raw' | 'binary';
  raw: string;
  rawType: 'text' | 'json' | 'xml' | 'html' | 'javascript';
  formData: FormDataItem[];
}

export interface FormDataItem {
  key: string;
  value: string;
  type?: 'text' | 'file';
  enabled: boolean;
}

export interface HttpResponse {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: any;
  time: number;
  size: number;
}

export interface Collection {
  id: string;
  name: string;
  requests: HttpRequest[];
}

export interface RequestTab {
  id: string;
  name: string;
  request: HttpRequest;
}