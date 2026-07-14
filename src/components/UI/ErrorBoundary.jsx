import React from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { AlertOctagon } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[DevHire Error Boundary] caught an error', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
          <Card className="max-w-md w-full text-center border-rose-500/20" hover={false}>
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-rose-50 dark:bg-rose-950/30 rounded-2xl">
                <AlertOctagon className="w-8 h-8 text-rose-500" />
              </div>
            </div>
            <Card.Title className="text-xl mb-2">Something went wrong</Card.Title>
            <Card.Description className="mb-6">
              An unexpected error occurred in this view. Please try reloading the application. If the problem persists, contact support.
            </Card.Description>
            
            {this.state.error && (
              <pre className="text-left bg-slate-100/50 dark:bg-slate-900/60 p-4 rounded-xl text-xs font-mono text-rose-600 dark:text-rose-400 overflow-x-auto mb-6 max-h-32">
                {this.state.error.toString()}
              </pre>
            )}

            <div className="flex gap-4 justify-center">
              <Button onClick={this.handleReload} variant="primary">
                Reload Page
              </Button>
              <Button onClick={() => window.location.href = '/'} variant="secondary">
                Go Dashboard
              </Button>
            </div>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
