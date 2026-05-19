import { MapPin } from 'lucide-react';

interface LoadingSpinnerProps {
  text?: string;
  subtext?: string;
}

export function LoadingSpinner({ text = 'Carregando...', subtext }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="relative w-16 h-16">
        <div className="w-16 h-16 border-4 border-violet-500/20 rounded-full" />
        <div className="w-16 h-16 border-4 border-transparent border-t-violet-500 rounded-full animate-spin absolute inset-0" />
        <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <MapPin className="w-4 h-4 text-violet-400" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-white font-medium">{text}</p>
        {subtext && <p className="text-slate-500 text-sm mt-1">{subtext}</p>}
      </div>
    </div>
  );
}
