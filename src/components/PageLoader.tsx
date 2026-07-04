interface PageLoaderProps {
  /** Optional message shown under the loader image */
  message?: string;
}

/**
 * Full-page centered loader using the branded Loder.png animation.
 * Use this anywhere an API call is in progress.
 */
export default function PageLoader({ message }: PageLoaderProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
      <img
        src="/images/loder.png"
        alt="Loading…"
        className="w-[600px] h-[600px] object-contain animate-bounce"
        style={{ animationDuration: '0.9s' }}
      />
      {message && (
        <p className="mt-4 text-sm font-medium text-gray-500 tracking-wide animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
}
