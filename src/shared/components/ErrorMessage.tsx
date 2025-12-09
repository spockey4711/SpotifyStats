import { Button } from '@/components/ui/button';
import { getErrorMessage } from '@/utils/errorMessages';

interface ErrorMessageProps {
  error: unknown;
  onRetry?: () => void;
  title?: string;
}

export function ErrorMessage({ error, onRetry, title = 'Error' }: ErrorMessageProps) {
  const message = getErrorMessage(error);

  return (
    <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <svg
            className="h-6 w-6 text-destructive"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-medium text-destructive">{title}</h3>
          <p className="mt-1 text-sm text-destructive/90">{message}</p>
          {onRetry && (
            <Button
              onClick={onRetry}
              variant="outline"
              size="sm"
              className="mt-3"
            >
              Try Again
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
