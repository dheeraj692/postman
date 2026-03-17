import { useState } from 'react';
import { HttpRequest, HttpResponse, Collection } from './types/api';
import { sendRequest, generateId } from './utils/api';
import { RequestPanel } from './components/RequestPanel';
import { ResponsePanel } from './components/ResponsePanel';
import { HistoryPanel } from './components/HistoryPanel';
import { CollectionsPanel } from './components/CollectionsPanel';
import { Layout, LayoutList, Menu, X } from 'lucide-react';
import { Button } from '../src/components/ui/button';

const defaultRequest: HttpRequest = {
  id: generateId(),
  method: 'GET',
  url: 'https://jsonplaceholder.typicode.com/posts/1',
  headers: [
    { key: 'Accept', value: 'application/json', enabled: true },
  ],
  queryParams: [],
  body: {
    type: 'none',
    raw: '',
    rawType: 'json',
    formData: [],
  },
  timestamp: Date.now(),
};

function App() {
  const [request, setRequest] = useState<HttpRequest>(defaultRequest);
  const [response, setResponse] = useState<HttpResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HttpRequest[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [showHistory, setShowHistory] = useState(true);
  const [showCollections, setShowCollections] = useState(true);

  const handleSend = async () => {
    setLoading(true);
    const updatedRequest = { ...request, timestamp: Date.now() };
    setRequest(updatedRequest);
    
    const result = await sendRequest(updatedRequest);
    setResponse(result);
    
    // Add to history
    setHistory(prev => [updatedRequest, ...prev.slice(0, 49)]);
    setLoading(false);
  };

  const handleSelectHistory = (historyRequest: HttpRequest) => {
    setRequest({ ...historyRequest, id: generateId() });
  };

  const handleCreateCollection = (name: string) => {
    const newCollection: Collection = {
      id: generateId(),
      name,
      requests: [],
    };
    setCollections(prev => [...prev, newCollection]);
  };

  const handleSaveToCollection = (collectionId: string) => {
    setCollections(prev => prev.map(col => {
      if (col.id === collectionId) {
        return {
          ...col,
          requests: [...col.requests, { ...request }],
        };
      }
      return col;
    }));
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-orange-500 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Layout className="w-6 h-6" />
            <span className="font-bold text-xl">Postman Clone</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowCollections(!showCollections)}
            className="text-white hover:bg-orange-600"
          >
            <LayoutList className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowHistory(!showHistory)}
            className="text-white hover:bg-orange-600"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Collections Sidebar */}
        {showCollections && (
          <CollectionsPanel
            collections={collections}
            onCreateCollection={handleCreateCollection}
            onSelectRequest={(id) => {
              const req = collections
                .flatMap(c => c.requests)
                .find(r => r.id === id);
              if (req) handleSelectHistory(req);
            }}
          />
        )}

        {/* History Sidebar */}
        {showHistory && (
          <HistoryPanel
            history={history}
            onSelectRequest={handleSelectHistory}
          />
        )}

        {/* Request/Response Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <RequestPanel
            request={request}
            onRequestChange={setRequest}
            onSend={handleSend}
            loading={loading}
          />
          <ResponsePanel response={response} />
        </div>
      </div>

      {/* Save to Collection Modal (simplified as dropdown) */}
      {collections.length > 0 && (
        <div className="fixed bottom-4 right-4">
          <select
            className="px-4 py-2 bg-orange-500 text-white rounded-lg shadow-lg hover:bg-orange-600 cursor-pointer"
            onChange={(e) => {
              if (e.target.value) {
                handleSaveToCollection(e.target.value);
                e.target.value = '';
              }
            }}
            value=""
          >
            <option value="">Save to Collection...</option>
            {collections.map(col => (
              <option key={col.id} value={col.id}>{col.name}</option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

export default App;