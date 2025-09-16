import React, { createContext, useState, useCallback } from 'react';

export type ToastProps = {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  timeout?: number;
  position?: 'top' | 'bottom';
};

export interface ToastContextProps {
  showToast: (toast: ToastProps) => void;
  toast: ToastProps | null;
}

export const ToastContext = createContext<ToastContextProps | undefined>(
  undefined
);

// A ref to hold the global toast function
let externalShowToast: ((toast: ToastProps) => void) | null = null;

// Safe exportable function
export const Toast = {
  showToast: (toast: ToastProps) => {
    if (externalShowToast) {
      externalShowToast(toast);
    } else {
      // No provider mounted yet — fail safely
      console.warn('ToastProvider not mounted yet');
    }
  },
};

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toast, setToast] = useState<ToastProps | null>(null);

  const showToast = useCallback((toast: ToastProps) => {
    setToast(toast);

    const timeout = toast.timeout ?? 3000; // default 3s
    const timer = setTimeout(() => {
      setToast(null);
    }, timeout);

    return () => clearTimeout(timer);
  }, []);

  // Assign the global reference safely
  externalShowToast = showToast;

  return (
    <ToastContext.Provider value={{ showToast, toast }}>
      {children}
    </ToastContext.Provider>
  );
};
