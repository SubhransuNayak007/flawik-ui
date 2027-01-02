import React from "react";
"use client";
import SmoothButton from "../smooth-button";
import { cn } from "../../smooth-lib/utils";
import { ArrowUp, Paperclip, Square, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion
} from "framer-motion";
import {
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import {
  getAIStateAccentColor,
  getAIStateMotion
} from "../ai-core";
import { badgeStyles } from "../badge";
const SUBMIT_ICON_SIZE = 17;
const STOP_ICON_SIZE = 13;
const MIN_ROWS = 1;
const MAX_ROWS = 8;
const COUNTER_VISIBLE_RATIO = 0.8;
const SPRING_DEFAULT = {
  bounce: 0.1,
  duration: 0.25,
  type: "spring"
};
const SPRING_SNAPPY = {
  bounce: 0,
  duration: 0.2,
  type: "spring"
};
const EASE_OUT = [0.23, 1, 0.32, 1];
const ATTACHMENT_STAGGER = 0.035;
const formatSize = (bytes) => {
  const kilobyte = 1024;
  if (bytes < kilobyte) {
    return `${bytes} B`;
  }
  const megabyte = kilobyte * kilobyte;
  if (bytes < megabyte) {
    return `${Math.round(bytes / kilobyte)} KB`;
  }
  return `${(bytes / megabyte).toFixed(1)} MB`;
};
const AIPromptInput = ({
  "aria-label": ariaLabel = "Prompt",
  attachments = [],
  children,
  className,
  disabled = false,
  maxLength,
  onAttach,
  onRemoveAttachment,
  onStop,
  onSubmit,
  onValueChange,
  placeholder = "Ask anything\u2026",
  state = "idle",
  value
}) => {
  const shouldReduceMotion = useReducedMotion();
  const stateMotion = getAIStateMotion(state);
  const accentColor = getAIStateAccentColor(state, "transparent");
  const textareaRef = useRef(null);
  const [internalValue, setInternalValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const counterId = useId();
  const isControlled = value !== void 0;
  const draft = isControlled ? value : internalValue;
  const isStreaming = state === "streaming";
  const canSubmit = draft.trim().length > 0 && !disabled;
  const resize = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) {
      return;
    }
    textarea.style.height = "auto";
    const lineHeight = Number.parseFloat(
      getComputedStyle(textarea).lineHeight || "20"
    );
    const maxHeight = lineHeight * MAX_ROWS;
    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
    textarea.style.overflowY = textarea.scrollHeight > maxHeight ? "auto" : "hidden";
  }, []);
  useLayoutEffect(() => {
    if (draft.length === 0 && textareaRef.current) {
      textareaRef.current.style.height = "";
    }
    resize();
  }, [draft, resize]);
  const handleChange = (event) => {
    const next = event.target.value;
    if (!isControlled) {
      setInternalValue(next);
    }
    onValueChange?.(next);
  };
  const submit = () => {
    if (disabled) {
      return;
    }
    if (isStreaming) {
      onStop?.();
      return;
    }
    if (!canSubmit) {
      return;
    }
    onSubmit?.(draft.trim());
    if (!isControlled) {
      setInternalValue("");
    }
  };
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };
  const counterVisible = maxLength !== void 0 && draft.length >= maxLength * COUNTER_VISIBLE_RATIO;
  const overLimit = maxLength !== void 0 && draft.length > maxLength;
  return <motion.div
    className={cn(
      "state-transition relative w-full rounded-md border bg-card shadow-xs",
      isFocused ? "focus-ring-within border-ring" : "border-input",
      disabled && "cursor-not-allowed border-foreground/20 bg-muted text-muted-foreground",
      className
    )}
    layout={shouldReduceMotion ? false : "position"}
    style={{
      // The accent ring is the only place status shows here: a composer that
      // changes shape per state would fight the text the user is writing.
      boxShadow: !isFocused && (state === "error" || state === "done") ? `0 0 0 1px ${accentColor}` : void 0
    }}
    transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
  >
      <AnimatePresence initial={false}>
        {attachments.length > 0 && <motion.div
    animate={{ gridTemplateRows: "1fr", opacity: 1 }}
    className="grid overflow-hidden"
    exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : { gridTemplateRows: "0fr", opacity: 0 }}
    initial={shouldReduceMotion ? { gridTemplateRows: "1fr", opacity: 1 } : { gridTemplateRows: "0fr", opacity: 0 }}
    transition={shouldReduceMotion ? { duration: 0 } : {
      gridTemplateRows: { duration: 0.25, ease: EASE_OUT },
      opacity: { duration: 0.18, ease: EASE_OUT }
    }}
  >
            <div className="min-h-0 overflow-hidden">
              <ul className="flex list-none flex-wrap gap-1.5 pointer-coarse:gap-y-[calc(var(--sui-control)-var(--sui-badge))] px-3 pt-3 pointer-coarse:pb-2.5">
                {attachments.map((attachment, index) => <motion.li
    animate={{ opacity: 1, scale: 1, y: 0 }}
    className={cn(
      badgeStyles(),
      "max-w-full",
      onRemoveAttachment && "pr-0"
    )}
    exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.9 }}
    initial={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 4 }}
    key={attachment.id}
    layout={!shouldReduceMotion}
    transition={shouldReduceMotion ? { duration: 0 } : {
      ...SPRING_DEFAULT,
      delay: index * ATTACHMENT_STAGGER
    }}
  >
                    <span className="min-w-0 max-w-40 truncate">
                      {attachment.name}
                    </span>
                    {attachment.size !== void 0 && <span className="text-muted-foreground">
                        {formatSize(attachment.size)}
                      </span>}
                    {onRemoveAttachment ? <SmoothButton
    aria-label={`Remove ${attachment.name}`}
    disabled={disabled}
    className="after:-translate-1/2 relative -my-1 size-6 rounded-full text-muted-foreground after:absolute after:top-1/2 after:left-1/2 after:size-6 pointer-coarse:after:size-(--sui-control)"
    onClick={() => onRemoveAttachment(attachment.id)}
    size="icon-sm"
    type="button"
    variant="ghost"
  >
                        <X aria-hidden="true" size={12} />
                      </SmoothButton> : null}
                  </motion.li>)}
              </ul>
            </div>
          </motion.div>}
      </AnimatePresence>

      <textarea
    aria-describedby={counterVisible ? counterId : void 0}
    aria-invalid={overLimit || void 0}
    aria-label={ariaLabel}
    className="max-h-64 w-full resize-none rounded-md bg-transparent px-3 pt-2 pb-2 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:placeholder:text-muted-foreground/70 md:pointer-fine:text-sm forced-colors:focus-visible:outline-auto"
    disabled={disabled}
    onBlur={() => setIsFocused(false)}
    onChange={handleChange}
    onFocus={() => setIsFocused(true)}
    onKeyDown={handleKeyDown}
    placeholder={placeholder}
    ref={textareaRef}
    rows={MIN_ROWS}
    value={draft}
  />

      <div className="flex items-center justify-between gap-2 px-2 pb-2">
        <div className="flex min-w-0 items-center gap-1">
          {onAttach ? <SmoothButton
    aria-label="Attach a file"
    className="text-muted-foreground"
    disabled={disabled}
    onClick={onAttach}
    size="icon-sm"
    type="button"
    variant="ghost"
  >
              <Paperclip aria-hidden="true" size={16} />
            </SmoothButton> : null}
          {children ? <div className="contents" inert={disabled}>
              {children}
            </div> : null}
        </div>

        <div className="flex items-center gap-2">
          <AnimatePresence initial={false}>
            {counterVisible ? <motion.span
    id={counterId}
    animate={{ opacity: 1, y: 0 }}
    className={cn(
      "text-xs tabular-nums",
      overLimit ? "text-destructive-ink" : "text-muted-foreground"
    )}
    exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 4 }}
    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
    transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
  >
                <span aria-hidden="true">
                  {draft.length}/{maxLength}
                </span>
                <span className="sr-only">
                  {draft.length} of {maxLength} characters
                  {overLimit ? ", over limit" : ""}
                </span>
              </motion.span> : null}
          </AnimatePresence>

          <AIPromptSubmit
    disabled={disabled || !(canSubmit || isStreaming)}
    isStreaming={isStreaming}
    onClick={submit}
    shouldReduceMotion={Boolean(shouldReduceMotion)}
    speed={stateMotion.speed}
  />
        </div>
      </div>
    </motion.div>;
};
const AIPromptSubmit = ({
  disabled,
  isStreaming,
  onClick,
  shouldReduceMotion,
  speed
}) => <motion.button
  aria-label={isStreaming ? "Stop generating" : "Send message"}
  className={cn(
    "focus-ring state-transition relative flex size-(--sui-control-sm) items-center justify-center rounded-md outline-none pointer-coarse:after:absolute pointer-coarse:after:size-(--sui-control)",
    disabled ? "cursor-not-allowed bg-muted text-muted-foreground" : "cursor-pointer bg-foreground text-background"
  )}
  disabled={disabled}
  onClick={onClick}
  transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
  type="button"
  whileHover={disabled || shouldReduceMotion ? void 0 : { scale: 1.05 }}
  whileTap={disabled || shouldReduceMotion ? void 0 : { scale: 0.95 }}
>
    {
  /* Real lucide glyphs, swapped rather than morphed.
     An earlier version interpolated one hand-authored `d` into another, which
     bought a nice fold at the cost of not being a lucide icon at all — and a
     filled wedge reads as "play", not "send". A thin stroked arrow is the
     convention, and lucide's own geometry is what the rest of the library
     uses. The swap is scale-and-fade so it still reads as one control. */
}
    <AnimatePresence initial={false} mode="popLayout">
      <motion.span
  animate={{ opacity: 1, scale: 1 }}
  className="flex items-center justify-center"
  exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.6 }}
  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.6 }}
  key={isStreaming ? "stop" : "send"}
  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18 / speed, ease: EASE_OUT }}
>
        {isStreaming ? <Square
  aria-hidden="true"
  className="fill-current"
  size={STOP_ICON_SIZE}
  strokeWidth={0}
/> : <ArrowUp aria-hidden="true" size={SUBMIT_ICON_SIZE} />}
      </motion.span>
    </AnimatePresence>
  </motion.button>;
var stdin_default = AIPromptInput;
export {
  stdin_default as default
};
