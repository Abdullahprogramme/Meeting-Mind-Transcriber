import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Loader2, X } from 'lucide-react';
import { useToastStore } from '../../store/toastStore';

export const ToastContainer: React.FC = () => {
  const toasts = useToastStore(state => state.toasts);
  const removeToast = useToastStore(state => state.removeToast);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <AnimatePresence>
        {toasts.map(toast => {
          let borderColor = '';
          let Icon: any = null;
          let iconColor = '';

          switch (toast.type) {
            case 'success':
              borderColor = 'border-l-status-success';
              Icon = CheckCircle2;
              iconColor = 'text-status-success';
              break;
            case 'error':
              borderColor = 'border-l-status-error';
              Icon = XCircle;
              iconColor = 'text-status-error';
              break;
            case 'processing':
              borderColor = 'border-l-status-warning';
              Icon = Loader2;
              iconColor = 'text-status-warning';
              break;
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={`
                bg-bg-surface border border-border-default border-l-[4px] ${borderColor}
                shadow-card rounded-md px-4 py-3 flex items-center gap-3 cursor-pointer
                min-w-[280px] max-w-[400px] group hover:bg-bg-elevated/80 transition-colors
              `}
              onClick={() => removeToast(toast.id)}
            >
              <Icon size={18} className={`${iconColor} shrink-0 ${toast.type === 'processing' ? 'animate-spin' : ''}`} />
              <div className="flex-1 text-text-primary text-[13px] leading-tight font-medium">
                {toast.message}
              </div>
              <X size={14} className="text-text-muted/40 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
