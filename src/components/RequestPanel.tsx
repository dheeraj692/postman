import { useState } from 'react';
import { Send, Clock, FileText, Database } from 'lucide-react';
import { HttpRequest, HttpMethod } from '../types/api';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { MethodSelector } from './MethodSelector';
import { KeyValueEditor, KeyValueItem } from './KeyValueEditor';
import { Textarea } from './ui/textarea';

interface RequestPanelProps {
  request: HttpRequest;
  onRequestChange: (request: HttpRequest) => void;
  onSend: () => void;
  loading: boolean;
}

export function RequestPanel({ request, onRequestChange, onSend, loading }: RequestPanelProps) {
  const updateField = <K extends keyof HttpRequest>(field: K, value: HttpRequest[K]) => {
    onRequestChange({ ...request, [field]: value });
  };

  const updateBody = <K extends keyof HttpRequest['body']>(field: K, value: HttpRequest['body'][K]) => {
    onRequestChange({ ...request, body: { ...request.body, [field]: value } });
  };

  return (
    <div className="border-b border-gray-200">
      {/* URL Bar */}
      <div className="flex items-center gap-2 p-4 bg-gray-50">
        <MethodSelector method={request.method} onMethodChange={(m) => updateField('method', m)} />
        <Input
          placeholder="Enter request URL"
          value={request.url}
          onChange={(e) => updateField('url', e.target.value)}
          className="flex-1 font-mono"
        />
        <Button onClick={onSend} disabled={loading || !request.url} className="bg-blue-600 hover:bg-blue-700">
          <Send className="w-4 h-4 mr-2" />
          {loading ? 'Sending...' : 'Send'}
        </Button>
      </div>

      {/* Request Details Tabs */}
      <Tabs defaultValue="params" className="w-full">
        <TabsList className="w-full justify-start border-b rounded-none h-12 px-4">
          <TabsTrigger value="params" className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none">
            <Clock className="w-4 h-4 mr-2" />
            Params
          </TabsTrigger>
          <TabsTrigger value="authorization" className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none">
            <FileText className="w-4 h-4 mr-2" />
            Authorization
          </TabsTrigger>
          <TabsTrigger value="headers" className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none">
            <Database className="w-4 h-4 mr-2" />
            Headers
          </TabsTrigger>
          <TabsTrigger value="body" className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none">
            <FileText className="w-4 h-4 mr-2" />
            Body
          </TabsTrigger>
        </TabsList>

        <TabsContent value="params" className="p-4">
          <KeyValueEditor
            items={request.queryParams}
            onChange={(items) => updateField('queryParams', items)}
            placeholder={{ key: 'Parameter name', value: 'Parameter value' }}
          />
        </TabsContent>

        <TabsContent value="authorization" className="p-4">
          <div className="space-y-4">
            <div className="text-sm text-gray-600">
              <p className="font-medium mb-2">Authorization types</p>
              <select className="w-full p-2 border rounded-md">
                <option>No Auth</option>
                <option>Bearer Token</option>
                <option>Basic Auth</option>
                <option>API Key</option>
              </select>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
              This authorization type is not yet implemented. Add headers manually in the Headers tab.
            </div>
          </div>
        </TabsContent>

        <TabsContent value="headers" className="p-4">
          <KeyValueEditor
            items={request.headers}
            onChange={(items) => updateField('headers', items)}
            placeholder={{ key: 'Header name', value: 'Header value' }}
          />
        </TabsContent>

        <TabsContent value="body" className="p-4">
          <div className="space-y-4">
            <div className="flex gap-2">
              {(['none', 'form-data', 'x-www-form-urlencoded', 'raw', 'binary'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => updateBody('type', type)}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                    request.body.type === type
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {request.body.type === 'raw' && (
              <div className="space-y-2">
                <select
                  value={request.body.rawType}
                  onChange={(e) => updateBody('rawType', e.target.value as any)}
                  className="px-3 py-1.5 text-sm border rounded-md bg-gray-50"
                >
                  <option value="text">Text</option>
                  <option value="json">JSON</option>
                  <option value="xml">XML</option>
                  <option value="html">HTML</option>
                  <option value="javascript">JavaScript</option>
                </select>
                <Textarea
                  value={request.body.raw}
                  onChange={(e) => updateBody('raw', e.target.value)}
                  placeholder="Request body content"
                  className="font-mono min-h-[300px]"
                />
              </div>
            )}

            {(request.body.type === 'form-data' || request.body.type === 'x-www-form-urlencoded') && (
              <KeyValueEditor
                items={request.body.formData}
                onChange={(items) => updateBody('formData', items)}
                placeholder={{ key: 'Key', value: 'Value' }}
              />
            )}

            {request.body.type === 'binary' && (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <p className="text-gray-500">Select a file to upload</p>
                <input type="file" className="mt-4" />
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}