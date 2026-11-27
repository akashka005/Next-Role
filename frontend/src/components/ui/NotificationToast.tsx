import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { AppNotification } from '../../types/analysis';

interface NotificationToastProps {
  notifications: AppNotification[];
  onDismiss: (id: string) => void;
}

export function NotificationToast({ notifications, onDismiss }: NotificationToastProps) {
  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {notifications.map((n) => {
        const icons = {
          success: <CheckCircle2 size={16} className="text-[#45B889] shrink-0" />,
          error: <AlertCircle size={16} className="text-[#E77983] shrink-0" />,
          warning: <AlertTriangle size={16} className="text-[#E6B566] shrink-0" />,
          info: <Info size={16} className="text-[#78B9C7] shrink-0" />,
        };

        const borders = {
          success: 'border-[#45B889]/30',
          error: 'border-[#E77983]/30',
          warning: 'border-[#E6B566]/30',
          info: 'border-[#78B9C7]/30',
        };

        return (
          <div
            key={n.id}
            className={`pointer-events-auto bg-[#1B2637] border ${borders[n.type]} text-[#F1F5F9] p-3 rounded-lg shadow-xl flex items-center justify-between gap-3 text-xs animate-in slide-in-from-bottom-2 fade-in duration-200`}
          >
            <div className="flex items-center gap-2.5">
              {icons[n.type]}
              <span className="leading-relaxed">{n.message}</span>
            </div>
            <button
              onClick={() => onDismiss(n.id)}
              className="text-[#748197] hover:text-[#F1F5F9] transition-colors p-1"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}