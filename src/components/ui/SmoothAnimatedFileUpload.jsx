import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'framer-motion';
import { useId, useRef, useState } from 'react';

const DURATION_INSTANT = { duration: 0 };
const EASE_OUT = [0.23, 1, 0.32, 1];
const SPRING_SNAPPY = { type: 'spring', bounce: 0, duration: 0.2 };

const cx = (...args) => args.filter(Boolean).join(' ');

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const fileId = (file) =>
  JSON.stringify([file.name, file.size, file.lastModified, file.type]);

function matchesAccept(file, accepted) {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return (
    accepted.length === 0 ||
    accepted.some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule);
      return rule.endsWith('/*')
        ? type.startsWith(rule.slice(0, -1))
        : type === rule;
    })
  );
}

function formatAccept(rule) {
  switch (rule) {
    case 'image/*':
      return 'Images';
    case 'audio/*':
      return 'Audio';
    case 'video/*':
      return 'Video';
    case 'application/pdf':
      return 'PDF';
    default:
      return rule.startsWith('.') ? rule.slice(1).toUpperCase() : rule;
  }
}

function Icon({ kind }) {
  const path = {
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6',
    remove: 'm7 7 10 10M17 7 7 17',
    upload: 'M12 16V4m-5 5 5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3',
  };
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      <path d={path[kind]} />
    </svg>
  );
}

function FileRow({ disabled, file, onRemove }) {
  const present = useIsPresent();
  const reduce = useReducedMotion();

  return (
    <motion.li
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 ps-2.5"
      exit={reduce ? { opacity: 0 } : { opacity: 0, x: 8 }}
      inert={!present ? '' : undefined}
      initial={reduce ? false : { opacity: 0, x: -8 }}
      layout={reduce ? false : 'position'}
      transition={
        reduce ? DURATION_INSTANT : { duration: 0.18, ease: EASE_OUT }
      }
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--sunken)] text-[var(--text-secondary)]">
        <Icon kind="file" />
      </span>
      <span className="grid min-w-0 flex-1">
        <span
          className="truncate text-sm font-semibold text-[var(--text-primary)]"
          title={file.name}
        >
          {file.name}
        </span>
        <span className="text-xs text-[var(--text-secondary)]">
          {formatFileSize(file.size)}
        </span>
      </span>
      <button
        aria-label={`Remove ${file.name}`}
        className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-md text-[var(--text-secondary)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] disabled:opacity-50"
        disabled={disabled}
        onClick={onRemove}
        type="button"
      >
        <Icon kind="remove" />
      </button>
    </motion.li>
  );
}

/**
 * SmoothAnimatedFileUpload — drag-and-drop file picker with animated file list.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAnimatedFileUpload({
  onFilesSelected,
  onFilesRejected,
  accept,
  multiple = true,
  maxSize,
  className,
  disabled = false,
}) {
  const reduce = useReducedMotion();
  const input = useRef(null);
  const control = useRef(null);
  const dragDepth = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState([]);
  const descriptionId = useId();
  const accepted = (accept ?? '')
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);

  const update = (next) => {
    setFiles(next);
    onFilesSelected?.(next);
  };

  const select = (incoming) => {
    if (disabled || incoming.length === 0) return;
    const candidates = incoming.filter((file) => matchesAccept(file, accepted));
    const valid =
      maxSize === undefined
        ? candidates
        : candidates.filter((file) => file.size <= maxSize);
    const rejected = incoming.length - candidates.length;
    const oversized = candidates.length - valid.length;
    const messages = [];
    if (rejected) {
      messages.push(
        rejected === 1
          ? 'This file type is not accepted.'
          : `${rejected} file types are not accepted.`,
      );
    }
    if (oversized && maxSize !== undefined) {
      const limit = formatFileSize(maxSize);
      messages.push(
        oversized === 1
          ? `This file exceeds the ${limit} limit.`
          : `${oversized} files exceed the ${limit} limit.`,
      );
    }
    setErrors(messages);
    if (messages.length) onFilesRejected?.(messages);
    if (valid.length === 0) return;
    if (!multiple) {
      update(valid.slice(0, 1));
      return;
    }
    const unique = new Map(
      [...files, ...valid].map((file) => [fileId(file), file]),
    );
    update([...unique.values()]);
  };

  return (
    <div className={cx('w-full space-y-2', className)}>
      <input
        accept={accept}
        disabled={disabled}
        hidden
        multiple={multiple}
        onChange={(event) => {
          select(Array.from(event.currentTarget.files ?? []));
          event.currentTarget.value = '';
        }}
        ref={input}
        type="file"
      />
      <motion.button
        aria-describedby={descriptionId}
        aria-label="File upload area. Drag and drop files or press to browse"
        className={cx(
          'flex w-full flex-col items-center gap-1.5 rounded-xl border border-dashed px-3 py-6 outline-none transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] enabled:cursor-pointer disabled:border-[var(--border)] disabled:bg-[var(--sunken)] disabled:text-[var(--text-subtle)]',
          dragging && !disabled
            ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/10'
            : 'border-[var(--border-strong)] bg-[var(--surface)] enabled:hover:bg-[var(--sunken)]',
        )}
        disabled={disabled}
        onClick={() => input.current?.click()}
        onDragEnter={(event) => {
          event.preventDefault();
          if (
            !disabled &&
            (event.dataTransfer?.types?.includes('Files') ?? true)
          ) {
            dragDepth.current += 1;
            setDragging(true);
          }
        }}
        onDragLeave={() => {
          dragDepth.current = Math.max(0, dragDepth.current - 1);
          if (!dragDepth.current) setDragging(false);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          dragDepth.current = 0;
          setDragging(false);
          select(Array.from(event.dataTransfer.files));
        }}
        ref={control}
        tabIndex={disabled ? -1 : undefined}
        type="button"
      >
        <motion.span
          animate={{
            scale: dragging && !reduce ? 1.08 : 1,
            y: dragging && !reduce ? -2 : 0,
          }}
          className={cx(
            'grid size-9 place-items-center rounded-lg bg-[var(--sunken)]',
            !disabled && 'text-[var(--component-accent)]',
          )}
          initial={false}
          transition={reduce ? DURATION_INSTANT : SPRING_SNAPPY}
        >
          <Icon kind="upload" />
        </motion.span>
        <span className="text-sm font-semibold text-[var(--text-primary)]">
          {dragging && !disabled ? 'Drop files here' : 'Choose files'}
        </span>
        <span className="text-xs text-[var(--text-secondary)]" id={descriptionId}>
          {accepted.length
            ? [...new Set(accepted.map(formatAccept))].join(', ')
            : 'Any file type'}
          {maxSize === undefined
            ? ''
            : ` · Up to ${formatFileSize(maxSize)} per file`}
        </span>
      </motion.button>
      {errors.length ? (
        <p className="text-sm font-semibold text-[var(--text-primary)]" role="alert">
          {errors.join(' ')}
        </p>
      ) : null}
      {files.length ? (
        <ul aria-label="Selected files" className="space-y-1">
          <AnimatePresence initial={false}>
            {files.map((file) => (
              <FileRow
                disabled={disabled}
                file={file}
                key={fileId(file)}
                onRemove={() => {
                  control.current?.focus({ preventScroll: true });
                  update(files.filter((item) => fileId(item) !== fileId(file)));
                }}
              />
            ))}
          </AnimatePresence>
        </ul>
      ) : null}
    </div>
  );
}
