/* Minimal runtime helpers for Lightswind-adapted components (zero external deps).
 * Provides cn(), cva(), and utility helpers matching the Lightswind MIT API.
 */

function toVal(mix) {
  let str = '';
  if (typeof mix === 'string' || typeof mix === 'number') {
    str += mix;
  } else if (typeof mix === 'object' && mix) {
    if (Array.isArray(mix)) {
      for (let i = 0; i < mix.length; i++) {
        if (mix[i]) {
          const y = toVal(mix[i]);
          if (y) str += (str ? ' ' : '') + y;
        }
      }
    } else {
      for (const k in mix) {
        if (mix[k]) str += (str ? ' ' : '') + k;
      }
    }
  }
  return str;
}

export function cn(...inputs) {
  let out = '';
  for (let i = 0; i < inputs.length; i++) {
    const x = inputs[i];
    if (x) {
      const y = toVal(x);
      if (y) out += (out ? ' ' : '') + y;
    }
  }
  return out;
}

/** Lightweight class-variance-authority compatible helper. */
export function cva(base = '', config = {}) {
  const { variants = {}, compoundVariants = [], defaultVariants = {} } = config;
  return (props = {}) => {
    const classes = [base];
    const resolved = { ...defaultVariants };
    for (const key of Object.keys(variants)) {
      if (props[key] !== undefined && props[key] !== null) {
        resolved[key] = props[key];
      }
      const val = resolved[key];
      if (val !== undefined && val !== null) {
        const cls = variants[key]?.[String(val)];
        if (cls) classes.push(cls);
      }
    }
    if (Array.isArray(compoundVariants)) {
      for (const cv of compoundVariants) {
        let match = true;
        for (const k of Object.keys(cv)) {
          if (k === 'class' || k === 'className') continue;
          const target = cv[k];
          const actual = resolved[k];
          if (Array.isArray(target)) {
            if (!target.includes(actual)) {
              match = false;
              break;
            }
          } else if (actual !== target) {
            match = false;
            break;
          }
        }
        if (match) classes.push(cv.class, cv.className);
      }
    }
    if (props.class) classes.push(props.class);
    if (props.className) classes.push(props.className);
    return cn(...classes);
  };
}

export function formatCurrency(amount, currency = 'USD', options) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    ...options,
  }).format(amount);
}

export function generateUniqueId(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function truncateText(text, maxLength) {
  if (!text || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

export function formatDate(date, options) {
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...options,
  }).format(date);
}

export function debounce(func, wait) {
  let timeout = null;
  return function (...args) {
    if (timeout !== null) clearTimeout(timeout);
    timeout = setTimeout(() => {
      timeout = null;
      func(...args);
    }, wait);
  };
}

export function throttle(func, limit) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}
