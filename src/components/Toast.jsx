import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Check, CircleAlert, X } from 'lucide-react';

const ToastContext = createContext(null);
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);
  return <ToastContext.Provider value={notify}>
    {children}
    {toast && <div className={`toast toast-${toast.type}`} role={toast.type === 'error' ? 'alert' : 'status'} aria-live="polite" key={toast.id}>
      {toast.type === 'error' ? <CircleAlert size={17}/> : <Check size={17}/>}<span>{toast.message}</span>
      <button aria-label="알림 닫기" onClick={() => setToast(null)}><X size={15}/></button>
    </div>}
  </ToastContext.Provider>;
}
export function useToast() {
  const notify = useContext(ToastContext);
  if (!notify) throw new Error('useToast must be used within ToastProvider');
  return notify;
}
