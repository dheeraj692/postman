import { Plus, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

export interface KeyValueItem {
  key: string;
  value: string;
  enabled: boolean;
}

interface KeyValueEditorProps {
  items: KeyValueItem[];
  onChange: (items: KeyValueItem[]) => void;
  placeholder?: { key: string; value: string };
}

export function KeyValueEditor({ items, onChange, placeholder = { key: 'Key', value: 'Value' } }: KeyValueEditorProps) {
  const addItem = () => {
    onChange([...items, { key: '', value: '', enabled: true }]);
  };

  const updateItem = (index: number, field: keyof KeyValueItem, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange(newItems);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={item.enabled}
            onChange={(e) => updateItem(index, 'enabled', e.target.checked)}
            className="w-4 h-4 rounded border-gray-300"
          />
          <Input
            placeholder={placeholder.key}
            value={item.key}
            onChange={(e) => updateItem(index, 'key', e.target.value)}
            className="flex-1"
          />
          <Input
            placeholder={placeholder.value}
            value={item.value}
            onChange={(e) => updateItem(index, 'value', e.target.value)}
            className="flex-1"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => removeItem(index)}
            className="text-red-500 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ))}
      <Button
        variant="outline"
        onClick={addItem}
        className="w-full border-dashed"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Item
      </Button>
    </div>
  );
}