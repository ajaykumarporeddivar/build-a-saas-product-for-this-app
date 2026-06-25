import { cn } from './utils';

const LoadingPage = () => {
  return (
    <div
      className={cn(
        'flex',
        'flex-col',
        'items-center',
        'justify-center',
        'h-screen',
        'bg-white',
        'text-black'
      )}
    >
      <h1 className={cn('text-3xl', 'font-bold', 'mb-4')}>Loading...</h1>
      <p className={cn('text-lg', 'mb-6')}>Please wait while the page is loading.</p>
    </div>
  );
};

export default LoadingPage;