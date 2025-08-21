"use client";

import * as React from "react";

type Toast = {
  id: string;
  title?: string;
  description?: string;
  action?: React.ReactNode;
};

const listeners: React.Dispatch<React.SetStateAction<Toast[]>>[] = [];
let memoryState: Toast[] = [];

export function useToast() {
  const [toasts, setToasts] = React.useState<Toast[]>(memoryState);

  React.useEffect(() => {
    listeners.push(setToasts);
    return () => {
      const index = listeners.indexOf(setToasts);
      if (index > -1) listeners.splice(index, 1);
    };
  }, []);

  return {
    toasts,
    toast: (toast: Toast) => {
      memoryState = [...memoryState, toast];
      listeners.forEach((listener) => listener(memoryState));
    },
    dismiss: (id: string) => {
      memoryState = memoryState.filter((toast) => toast.id !== id);
      listeners.forEach((listener) => listener(memoryState));
    },
  };
}
