'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';

export type ModalType = 'success' | 'error' | 'warning' | 'info';

export interface ModalOptions {
  type?: ModalType;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
}

interface ModalContextType {
  showModal: (options: ModalOptions) => void;
  showSuccess: (title: string, message: string, onConfirm?: () => void, confirmText?: string) => void;
  showError: (title: string, message: string) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [modal, setModal] = useState<(ModalOptions & { open: boolean }) | null>(null);

  const closeModal = useCallback(() => setModal(null), []);

  const showModal = useCallback((options: ModalOptions) => {
    setModal({ ...options, open: true });
  }, []);

  const showSuccess = useCallback(
    (title: string, message: string, onConfirm?: () => void, confirmText = 'Done') => {
      setModal({ type: 'success', title, message, confirmText, onConfirm, open: true });
    },
    [],
  );

  const showError = useCallback((title: string, message: string) => {
    setModal({ type: 'error', title, message, confirmText: 'Close', open: true });
  }, []);

  const iconMap = {
    success: <CheckCircle2 className="w-6 h-6 text-[#0f766e]" />,
    error: <XCircle className="w-6 h-6 text-[#a12c29]" />,
    warning: <AlertTriangle className="w-6 h-6 text-[#674f22]" />,
    info: <Info className="w-6 h-6 text-[#0f766e]" />,
  };

  const bgMap = {
    success: 'bg-[#eaf5ef]',
    error: 'bg-[#fdeceb]',
    warning: 'bg-[#f8f1de]',
    info: 'bg-[#eaf5ef]',
  };

  return (
    <ModalContext.Provider value={{ showModal, showSuccess, showError, closeModal }}>
      {children}
      {modal?.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4">
          <div className="bg-white border border-[#dfe9e3] rounded-[18px] max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${bgMap[modal.type || 'info']}`}>
                {iconMap[modal.type || 'info']}
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="p-2 rounded-lg bg-[#eaf5ef] text-[#0f655e] hover:bg-[#d1e7df] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-xl font-bold text-[#112f2b] mb-2">{modal.title}</h3>
            <p className="text-sm text-[#46615c] leading-relaxed mb-6">{modal.message}</p>
            <div className="flex items-center gap-3">
              {modal.cancelText && (
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#eaf5ef] text-[#0f655e] text-sm font-semibold hover:bg-[#d9ece3] transition-colors cursor-pointer"
                >
                  {modal.cancelText}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const cb = modal.onConfirm;
                  closeModal();
                  cb?.();
                }}
                className={`flex-1 py-2.5 px-4 rounded-xl text-white text-sm font-semibold transition-colors cursor-pointer ${
                  modal.type === 'error'
                    ? 'bg-[#a12c29] hover:bg-[#8b2522]'
                    : 'bg-[#0f766e] hover:bg-[#0f655e]'
                }`}
              >
                {modal.confirmText || 'OK'}
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
};

export const useResponseModal = () => {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useResponseModal must be used inside ModalProvider');
  return ctx;
};
