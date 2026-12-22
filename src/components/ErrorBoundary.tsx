import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful UI recovery handled by fallback view
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F7F8F6] px-5 text-center">
          <p className="font-sans text-[12px] uppercase tracking-[0.14em] text-[#55564F]">
            Delhi
          </p>
          <h1 className="mt-3 font-serif text-[36px] text-[#111111]">
            Something went wrong.
          </h1>
          <p className="mt-3 max-w-[44ch] font-sans text-[16px] font-light text-[#55564F]">
            Please reload the page to continue browsing.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#111111] px-7 text-[13px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#1F4433]"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
