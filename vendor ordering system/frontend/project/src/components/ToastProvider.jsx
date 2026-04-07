import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const ToastContext = createContext(null);

function ToastViewport({ toasts, dismiss }) {
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[120] flex w-[min(24rem,calc(100%-2rem))] flex-col gap-3">
      {toasts.map((toast) => {
        const toneClasses =
          toast.type === "success"
            ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-100"
            : toast.type === "error"
              ? "border-rose-400/30 bg-rose-500/10 text-rose-100"
              : "border-cyan-400/30 bg-cyan-500/10 text-cyan-100";

        return (
          <article
            key={toast.id}
            className={`pointer-events-auto rounded-2xl border px-4 py-3 shadow-xl backdrop-blur ${toneClasses}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">{toast.title}</p>
                {toast.description && (
                  <p className="mt-1 text-sm/6 opacity-90">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                className="rounded-md px-2 py-1 text-xs font-semibold opacity-80 transition hover:bg-white/10 hover:opacity-100"
                onClick={() => dismiss(toast.id)}
                type="button"
              >
                Close
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    ({ type = "info", title, description, duration = 3200 }) => {
      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      setToasts((prev) => [...prev, { id, type, title, description }]);

      if (duration > 0) {
        window.setTimeout(() => {
          dismiss(id);
        }, duration);
      }
    },
    [dismiss],
  );

  const value = useMemo(
    () => ({
      push,
      success: (title, description) =>
        push({ type: "success", title, description }),
      error: (title, description) =>
        push({ type: "error", title, description }),
      info: (title, description) => push({ type: "info", title, description }),
    }),
    [push],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport dismiss={dismiss} toasts={toasts} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
