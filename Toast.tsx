import { CheckCircle, XCircle, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function Toast() {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  const icons = {
    success: <CheckCircle className="w-4 h-4 text-emerald-400" />,
    error: <XCircle className="w-4 h-4 text-red-400" />,
    info: <Info className="w-4 h-4 text-blue-400" />,
  };

  const borders = {
    success: 'border-emerald-500/30',
    error: 'border-red-500/30',
    info: 'border-blue-500/30',
  };

  const type = toastMessage.type as 'success' | 'error' | 'info';

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl glass border ${borders[type]} shadow-2xl animate-fade-in`}
      style={{ animation: 'count-up 0.3s ease' }}>
      {icons[type]}
      <span className="text-sm text-slate-200">{toastMessage.message}</span>
    </div>
  );
}
