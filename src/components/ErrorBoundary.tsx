import React, { Component, ErrorInfo, ReactNode } from 'react';
import i18n from '../i18n';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white p-6">
          <div className="w-full max-w-2xl">
            <h1 className="mb-4 text-3xl">{i18n.t('pagesMisc.errorBoundary.title')}</h1>
            <p className="mb-6 overflow-auto bg-brand-mist p-4 font-mono text-sm text-slate-800">
              {this.state.error?.message}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="min-h-12 rounded bg-brand-blue px-6 font-semibold text-white hover:bg-brand-indigo"
            >
              {i18n.t('pagesMisc.errorBoundary.reload')}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
