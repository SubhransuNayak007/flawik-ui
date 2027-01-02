import { useEffect, useState } from 'react';

const TOAST_LIMIT = 20;
const TOAST_REMOVE_DELAY = 1000;
let count = 0;
let memoryState = { toasts: [] };
const listeners = [];
const toastTimeouts = new Map();

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return String(count);
}

function dispatch(action) {
  switch (action.type) {
    case 'ADD_TOAST':
      memoryState = { toasts: [action.toast, ...memoryState.toasts].slice(0, TOAST_LIMIT) };
      break;
    case 'UPDATE_TOAST':
      memoryState = {
        toasts: memoryState.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      };
      break;
    case 'DISMISS_TOAST':
      memoryState = {
        toasts: memoryState.toasts.map((t) =>
          action.toastId === undefined || t.id === action.toastId ? { ...t, open: false } : t
        ),
      };
      break;
    case 'REMOVE_TOAST':
      memoryState = {
        toasts:
          action.toastId === undefined
            ? []
            : memoryState.toasts.filter((t) => t.id !== action.toastId),
      };
      break;
    default:
      break;
  }
  listeners.forEach((l) => l(memoryState));
}

function dismissToast(id) {
  dispatch({ type: 'DISMISS_TOAST', toastId: id });
  const existing = toastTimeouts.get(id);
  if (existing) {
    clearTimeout(existing);
    toastTimeouts.delete(id);
  }
  setTimeout(() => dispatch({ type: 'REMOVE_TOAST', toastId: id }), TOAST_REMOVE_DELAY);
}

export function toast(props = {}) {
  const id = genId();
  const duration = props.duration ?? 4000;

  if (duration !== Infinity) {
    const t = setTimeout(() => {
      dismissToast(id);
    }, duration);
    toastTimeouts.set(id, t);
  }

  const update = (next) => {
    dispatch({ type: 'UPDATE_TOAST', toast: { ...next, id } });
    return id;
  };
  const dismiss = () => dismissToast(id);

  dispatch({
    type: 'ADD_TOAST',
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
        props.onOpenChange?.(open);
      },
    },
  });

  return { id, dismiss, update };
}

toast.default = (p) => toast({ ...p, type: 'default' });
toast.destructive = (p) => toast({ ...p, type: 'destructive', variant: 'destructive' });
toast.success = (p) => toast({ ...p, type: 'success', variant: 'success' });
toast.warning = (p) => toast({ ...p, type: 'warning', variant: 'warning' });
toast.info = (p) => toast({ ...p, type: 'info', variant: 'info' });
toast.loading = (p) => toast({ ...p, type: 'loading', variant: 'loading', duration: Infinity });
toast.promise = (promise, msgs) => {
  const loadingProps = typeof msgs.loading === 'string' ? { title: msgs.loading } : msgs.loading;
  const handle = toast({ ...loadingProps, type: 'loading', variant: 'loading', duration: Infinity });
  promise
    .then((data) => {
      const succ = typeof msgs.success === 'function' ? msgs.success(data) : msgs.success;
      const p = typeof succ === 'string' ? { title: succ } : succ;
      handle.update({ ...p, type: 'success', variant: 'success', duration: p.duration || 4000 });
      setTimeout(handle.dismiss, p.duration || 4000);
    })
    .catch((err) => {
      const fail = typeof msgs.error === 'function' ? msgs.error(err) : msgs.error;
      const p = typeof fail === 'string' ? { title: fail } : fail;
      handle.update({ ...p, type: 'destructive', variant: 'destructive', duration: p.duration || 5000 });
      setTimeout(handle.dismiss, p.duration || 5000);
    });
  return promise;
};

export function useToast() {
  const [state, setState] = useState(memoryState);
  useEffect(() => {
    listeners.push(setState);
    return () => {
      const idx = listeners.indexOf(setState);
      if (idx > -1) listeners.splice(idx, 1);
    };
  }, []);
  return {
    ...state,
    toast,
    dismiss: dismissToast,
  };
}
