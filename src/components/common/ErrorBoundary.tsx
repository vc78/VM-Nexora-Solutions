import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Log structural error info without user/form PII
    if (typeof console !== 'undefined') {
      console.error('[VM Nexora ErrorBoundary]', error.message, info.componentStack);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F1F7FF] px-4 py-16 text-center">
          <div className="max-w-md rounded-3xl border border-[#DCE8F7] bg-white p-8 shadow-card">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1F7FF] text-[#0759D1]">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-[#092B59]">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#60738D]">
              An unexpected display issue occurred. Reload the page or return to the VM Nexora Solutions homepage.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0759D1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#092B59] cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Reload Page</span>
              </button>
              <a
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#DCE8F7] bg-white px-4 py-2.5 text-sm font-semibold text-[#092B59] hover:bg-[#F1F7FF]"
              >
                <Home className="h-4 w-4" />
                <span>Go Home</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
