import { Folder, Plus, ChevronRight, ChevronDown } from 'lucide-react';
import { Collection } from '../types/api';
import { Button } from '../components/ui/button';
import { Input } from '..//components/ui/input';
import { useState } from 'react';

interface CollectionsPanelProps {
  collections: Collection[];
  onCreateCollection: (name: string) => void;
  onSelectRequest: (requestId: string) => void;
}

export function CollectionsPanel({ collections, onCreateCollection, onSelectRequest }: CollectionsPanelProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [showNewInput, setShowNewInput] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');

  const toggleExpand = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCreate = () => {
    if (newCollectionName.trim()) {
      onCreateCollection(newCollectionName.trim());
      setNewCollectionName('');
      setShowNewInput(false);
    }
  };

  return (
    <div className="w-64 border-r border-gray-200 bg-white flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="font-semibold text-gray-700 flex items-center gap-2 mb-3">
          <Folder className="w-4 h-4" />
          Collections
        </h2>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowNewInput(true)}
          className="w-full"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Collection
        </Button>
        {showNewInput && (
          <div className="mt-2 flex gap-2">
            <Input
              placeholder="Collection name"
              value={newCollectionName}
              onChange={(e) => setNewCollectionName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
              autoFocus
            />
            <Button size="sm" onClick={handleCreate}>Add</Button>
          </div>
        )}
      </div>
      <div className="flex-1 overflow-auto">
        {collections.length === 0 ? (
          <div className="p-4 text-sm text-gray-500 text-center">
            No collections yet
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {collections.map((collection) => (
              <div key={collection.id}>
                <button
                  onClick={() => toggleExpand(collection.id)}
                  className="w-full p-3 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Folder className="w-4 h-4 text-amber-500" />
                    <span className="font-medium text-gray-700">{collection.name}</span>
                  </div>
                  {expanded[collection.id] ? (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  )}
                </button>
                {expanded[collection.id] && (
                  <div className="pl-8 pr-3 pb-3 space-y-1">
                    {collection.requests.map((request) => (
                      <button
                        key={request.id}
                        onClick={() => onSelectRequest(request.id)}
                        className="w-full p-2 text-left hover:bg-gray-100 rounded transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                            request.method === 'GET' ? 'bg-green-100 text-green-700' :
                            request.method === 'POST' ? 'bg-amber-100 text-amber-700' :
                            request.method === 'PUT' ? 'bg-blue-100 text-blue-700' :
                            request.method === 'DELETE' ? 'bg-red-100 text-red-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {request.method}
                          </span>
                          <span className="text-sm text-gray-600 truncate">
                            {request.url.split('/').pop() || request.url}
                          </span>
                        </div>
                      </button>
                    ))}
                    {collection.requests.length === 0 && (
                      <p className="text-sm text-gray-400 py-2">No requests</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}