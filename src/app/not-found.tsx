import { cn } from './utils';

const NotFoundPage = () => {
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
      <h1 className={cn('text-3xl', 'font-bold', 'mb-4')}>404: Page Not Found</h1>
      <p className={cn('text-lg', 'mb-6')}>The page you are looking for does not exist.</p>
    </div>
  );
};

export default NotFoundPage;