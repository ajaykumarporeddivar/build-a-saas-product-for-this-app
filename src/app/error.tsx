import { ErrorBoundary as ReactErrorBoundary } from 'react-error-boundary';
import { cn } from './utils';

const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div
      role="alert"
      className={cn(
        'container',
        'mx-auto',
        'p-4',
        'pt-6',
        'md:p-6',
        'md:pt-6',
        'shadow-md',
        'bg-white',
        'text-red-600',
        'rounded-md'
      )}
    >
      <h2 className={cn('text-lg', 'font-medium', 'text-red-600', 'mb-2')}>Error</h2>
      <p>{error.message}</p>
      <button
        type="button"
        className={cn(
          'mt-4',
          'text-sm',
          'font-medium',
          'text-white',
          'bg-red-600',
          'hover:bg-red-800',
          'rounded-md',
          'py-2',
          'px-4'
        )}
        onClick={resetErrorBoundary}
      >
        Try again
      </button>
    </div>
  );
};

const ErrorBoundary = ({ children }) => {
  return (
    <ReactErrorBoundary FallbackComponent={ErrorFallback}>
      {children}
    </ReactErrorBoundary>
  );
};

export default ErrorBoundary;