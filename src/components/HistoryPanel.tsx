import { Clock } from 'lucide-react';
import { HttpRequest } from '../types/api';
import { formatTime } from '../utils/api';

interface HistoryPanelProps {
  history: HttpRequest[];
  onSelectRequest: (request: HttpRequest) => void;
}

export function HistoryPanel({ history, onSelectRequest }: HistoryPanelProps) {
  return (
    <div className="w-64 border-r border-gray-200 bg-gray-50 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="font-semibold text-gray-700 flex items-center gap-2">
          <Clock className="w-4 h-4" />
          History
        </h2>
      </div>
      <div className="flex-1 overflow-auto">
        {history.length === 0 ? (
          <div className="p-4 text-sm text-gray-500 text-center">
            No requests yet
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {history.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectRequest(item)}
                className="w-full p-3 text-left hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                    item.method === 'GET' ? 'bg-green-100 text-green-700' :
                    item.method === 'POST' ? 'bg-amber-100 text-amber-700' :
                    item.method === 'PUT' ? 'bg-blue-100 text-blue-700' :
                    item.method === 'DELETE' ? 'bg-red-100 text-red-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {item.method}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <div className="text-sm text-gray-700 truncate font-mono">
                  {item.url}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}