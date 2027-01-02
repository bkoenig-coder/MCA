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
        <div className="on-black flex min-h-screen items-center justify-center p-6">
          <div className="w-full max-w-2xl">
            <h1 className="title-3 mb-5">{i18n.t('pagesMisc.errorBoundary.title')}</h1>
            <p className="mb-7 overflow-auto border-l-8 border-white bg-white/10 p-4 font-mono text-base">
              {this.state.error?.message}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-white px-8 py-4 text-lg font-bold text-black"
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
