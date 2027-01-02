// perf: isolated error boundary with retry & stale-chunk auto-recovery after deploys
import React, { Component } from 'react';
import { AlertCircle, RotateCw } from 'lucide-react';
import { forceReloadPage, isChunkLoadError, tryReloadForChunkError } from '../../lib/chunkRecovery';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, isChunkError: false, reloading: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error, isChunkError: isChunkLoadError(error) };
  }

  componentDidCatch(error, errorInfo) {
    // console.error (not .warn) so failures show up under the default
    // devtools console filter instead of being easy to miss.
    console.error('[Flawik ErrorBoundary caught component load failure]:', error, errorInfo);
    if (isChunkLoadError(error) && tryReloadForChunkError()) {
      this.setState({ reloading: true });
    }
  }

  handleRetry = () => {
    if (this.state.isChunkError) {
      forceReloadPage();
      return;
    }
    this.setState({ hasError: false, error: null, isChunkError: false, reloading: false });
    if (this.props.onRetry) {
      this.props.onRetry();
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback({
          retry: this.handleRetry,
          error: this.state.error,
        });
      }

      const { isChunkError, reloading } = this.state;

      return (
        <div
          data-nosnippet
          className={`flex flex-col items-center justify-center p-6 text-center rounded-2xl border border-[var(--border)] bg-[var(--elevated)] text-neutral-800 dark:text-neutral-200 select-none ${
            this.props.className || 'w-full max-w-md min-h-[220px]'
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-[var(--sunken)] flex items-center justify-center text-[var(--text-secondary)] mb-3 shadow-sm">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            {reloading
              ? 'Updating to latest version…'
              : isChunkError
                ? 'A newer version is available'
                : "Couldn't load this component"}
          </h4>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 max-w-xs">
            {reloading
              ? 'Refreshing automatically so every element loads cleanly.'
              : isChunkError
                ? 'This tab references an older build. Reload to get the latest components.'
                : 'There was an issue fetching the component bundle.'}
          </p>
          {!reloading && (
            <button
              type="button"
              onClick={this.handleRetry}
              className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium bg-[var(--surface)] hover:bg-[var(--elevated)] border border-[var(--border)] text-[var(--text-primary)] shadow-2xs transition-[transform,background-color,border-color] active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>{isChunkError ? 'Reload page' : 'Retry'}</span>
            </button>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
