import React from 'react';

const KBD_KEYS_MAP = {
  command: '⌘',
  shift: '⇧',
  ctrl: '⌃',
  option: '⌥',
  enter: '↵',
  delete: '⌫',
  escape: '⎋',
  tab: '⇥',
  capslock: '⇪',
  up: '↑',
  right: '→',
  down: '↓',
  left: '←',
  pageup: '⇞',
  pagedown: '⇟',
  home: '↖',
  end: '↘',
  help: '?',
  space: '␣',
  fn: 'Fn',
  win: '⌘',
  alt: '⌥',
};

const KBD_KEYS_LABEL_MAP = {
  command: 'Command',
  shift: 'Shift',
  ctrl: 'Control',
  option: 'Option',
  enter: 'Enter',
  delete: 'Delete',
  escape: 'Escape',
  tab: 'Tab',
  capslock: 'Caps Lock',
  up: 'Up',
  right: 'Right',
  down: 'Down',
  left: 'Left',
  pageup: 'Page Up',
  pagedown: 'Page Down',
  home: 'Home',
  end: 'End',
  help: 'Help',
  space: 'Space',
  fn: 'Fn',
  win: 'Win',
  alt: 'Alt',
};

const VARIANT_CLASSES = {
  default: 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)]',
  light: 'border-transparent bg-transparent text-[var(--text-secondary)]',
};

export function KbdRoot({ variant = 'default', className = '', children, ...props }) {
  return (
    <kbd
      data-slot="kbd"
      data-variant={variant}
      className={`inline-flex items-center gap-0.5 rounded-md border px-1.5 py-0.5 font-sans text-xs font-semibold leading-none ${
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.default
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </kbd>
  );
}

KbdRoot.displayName = 'HeroUI.Kbd';

export function KbdAbbr({ keyValue, className = '', ...props }) {
  return (
    <abbr
      data-slot="kbd-abbr"
      title={KBD_KEYS_LABEL_MAP[keyValue] || keyValue}
      className={`no-underline ${className}`.trim()}
      {...props}
    >
      {KBD_KEYS_MAP[keyValue] || keyValue}
    </abbr>
  );
}

KbdAbbr.displayName = 'HeroUI.Kbd.Abbr';

export function KbdContent({ children, className = '', ...props }) {
  return (
    <span data-slot="kbd-content" className={className} {...props}>
      {children}
    </span>
  );
}

KbdContent.displayName = 'HeroUI.Kbd.Content';

const HeroUiKbd = Object.assign(KbdRoot, {
  Abbr: KbdAbbr,
  Content: KbdContent,
});

export default HeroUiKbd;
