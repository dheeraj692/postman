import { HttpResponse } from '../types/api';
import { formatSize, formatTime } from '../utils/api';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface ResponsePanelProps {
  response: HttpResponse | null;
}

export function ResponsePanel({ response }: ResponsePanelProps) {
  if (!response) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center text-gray-400">
          <p className="text-lg">Send a request to see the response</p>
          <p className="text-sm mt-2">Enter a URL above and click Send</p>
        </div>
      </div>
    );
  }

  const isSuccess = response.status >= 200 && response.status < 300;
  const isError = response.status >= 400;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Response Status Bar */}
      <div className="flex items-center gap-4 px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center gap-2">
          {isSuccess ? (
            <CheckCircle className="w-5 h-5 text-green-500" />
          ) : isError ? (
            <XCircle className="w-5 h-5 text-red-500" />
          ) : (
            <AlertCircle className="w-5 h-5 text-amber-500" />
          )}
          <span className={`font-semibold ${isSuccess ? 'text-green-600' : isError ? 'text-red-600' : 'text-amber-600'}`}>
            {response.status} {response.statusText}
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>⏱️ {formatTime(response.time)}</span>
          <span>📦 {formatSize(response.size)}</span>
        </div>
      </div>

      {/* Response Content */}
      <Tabs defaultValue="body" className="flex-1 flex flex-col">
        <TabsList className="w-full justify-start border-b rounded-none h-12 px-4">
          <TabsTrigger value="body" className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none">
            Body
          </TabsTrigger>
          <TabsTrigger value="headers" className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none">
            Headers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="body" className="flex-1 overflow-auto p-4">
          <div className="max-h-[400px] overflow-auto">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto font-mono text-sm">
            {typeof response.data === 'object' 
              ? JSON.stringify(response.data, null, 2) 
              : response.data}
          </pre>
          </div>
        </TabsContent>

        <TabsContent value="headers" className="flex-1 overflow-auto p-4">
          <div className="max-h-[400px] overflow-auto">
          <div className="space-y-2">
            {Object.entries(response.headers).map(([key, value]) => (
              <div key={key} className="flex gap-4 p-2 bg-gray-50 rounded">
                <span className="font-medium text-gray-700 w-1/3">{key}</span>
                <span className="text-gray-600 flex-1 break-all">{value}</span>
              </div>
            ))}
          </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}