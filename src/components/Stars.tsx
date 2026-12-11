export function Stars({ rating, count, size = 14 }: { rating: number; count?: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted">
      <span className="flex" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill = Math.max(0, Math.min(1, rating - (i - 1)));
          return (
            <svg key={i} width={size} height={size} viewBox="0 0 20 20" aria-hidden>
              <defs>
                <linearGradient id={`s${i}-${fill}`}>
                  <stop offset={fill} stopColor="#a8322d" />
                  <stop offset={fill} stopColor="#d9cfbf" />
                </linearGradient>
              </defs>
              <path
                fill={`url(#s${i}-${fill})`}
                d="m10 1.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9z"
              />
            </svg>
          );
        })}
      </span>
      {count !== undefined && <span>({count})</span>}
    </span>
  );
}
