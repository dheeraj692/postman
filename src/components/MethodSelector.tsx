import { HttpMethod } from '../types/api';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

interface MethodSelectorProps {
  method: HttpMethod;
  onMethodChange: (method: HttpMethod) => void;
}

const methods: HttpMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];

const methodColors: Record<HttpMethod, string> = {
  GET: 'bg-green-100 text-green-700 hover:bg-green-200',
  POST: 'bg-amber-100 text-amber-700 hover:bg-amber-200',
  PUT: 'bg-blue-100 text-blue-700 hover:bg-blue-200',
  PATCH: 'bg-orange-100 text-orange-700 hover:bg-orange-200',
  DELETE: 'bg-red-100 text-red-700 hover:bg-red-200',
  HEAD: 'bg-purple-100 text-purple-700 hover:bg-purple-200',
  OPTIONS: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
};

export function MethodSelector({ method, onMethodChange }: MethodSelectorProps) {
  return (
    <Select value={method} onValueChange={(value) => onMethodChange(value as HttpMethod)}>
      <SelectTrigger className={`w-28 font-semibold ${methodColors[method]}`}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {methods.map((m) => (
          <SelectItem key={m} value={m} className={methodColors[m]}>
            {m}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}