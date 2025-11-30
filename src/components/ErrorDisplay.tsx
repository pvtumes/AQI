import { AlertCircle } from 'lucide-react';

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay = ({ message }: ErrorDisplayProps) => {
  return (
    <div className="w-full max-w-2xl bg-red-50 border border-red-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-start gap-3">
        <AlertCircle className="text-red-600 flex-shrink-0 mt-1" size={24} />
        <div>
          <h3 className="text-lg font-semibold text-red-800 mb-1">Error</h3>
          <p className="text-red-700">{message}</p>
        </div>
      </div>
    </div>
  );
};
