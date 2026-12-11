import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f8f4eb] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-stone-200 rounded-lg p-6 shadow-sm space-y-4">
            <h2 className="font-display text-xl font-bold text-[#255234]">
              Portal Notice
            </h2>
            <p className="text-sm text-stone-700 leading-relaxed">
              Something interrupted this operation. Please reload or return to the home view.
            </p>
            <div className="bg-stone-50 border border-stone-200 rounded p-3 text-xs text-stone-600 font-mono break-all">
              {this.state.errorMessage}
            </div>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                window.location.hash = '#home';
              }}
              className="px-4 py-2 rounded bg-[#255234] text-white text-xs font-bold hover:bg-[#1b3c25]"
            >
              Return to Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
