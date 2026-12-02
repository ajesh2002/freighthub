import * as React from 'react';
import { Icon } from '../Icon';
import './Toast.css';

interface ToastApi { show: (message: React.ReactNode, opts?: { duration?: number; icon?: string }) => void; hide: () => void }
const Ctx = React.createContext<ToastApi | null>(null);

export function useToast(): ToastApi {
  const v = React.useContext(Ctx);
  if (!v) throw new Error('useToast must be used inside <ToastProvider>');
  return v;
}

export interface ToastProviderProps { duration?: number; children: React.ReactNode }

/** One toast at a time; a new message replaces the current one and restarts the timer (as in the Artifact). */
export function ToastProvider({ duration = 2600, children }: ToastProviderProps) {
  const [msg, setMsg] = React.useState<{ text: React.ReactNode; icon: string } | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>();
  const hide = React.useCallback(() => { clearTimeout(timer.current); setMsg(null); }, []);
  const show = React.useCallback<ToastApi['show']>((text, opts) => {
    clearTimeout(timer.current);
    setMsg({ text, icon: opts?.icon ?? 'circle-check' });
    timer.current = setTimeout(() => setMsg(null), opts?.duration ?? duration);
  }, [duration]);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const api = React.useMemo(() => ({ show, hide }), [show, hide]);
  return (
    <Ctx.Provider value={api}>
      {children}
      {msg && (
        <div className="fh-toast" role="status" aria-live="polite">
          <Icon name={msg.icon} className="fh-toast__icon" />
          <span>{msg.text}</span>
        </div>
      )}
    </Ctx.Provider>
  );
}
