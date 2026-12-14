import { Component, ErrorInfo, ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#121212] text-white flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#18181B] border border-[#D4AF37]/30 rounded-3xl p-8 space-y-4 text-center shadow-2xl">
            <h1 className="font-serif text-2xl font-bold text-[#D4AF37]">Something went wrong</h1>
            <p className="text-sm text-zinc-300 leading-relaxed">
              We encountered an unexpected issue while loading this view. Please reload the page or return home.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="bg-[#D4AF37] text-[#121212] font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#C5A059] transition-colors"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
                className="bg-white/10 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-white/20 transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
