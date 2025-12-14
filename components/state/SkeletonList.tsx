interface SkeletonListProps {
  rows?: number;
}

export function SkeletonList({ rows = 5 }: SkeletonListProps) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="h-10 w-full rounded-xl bg-border/30 shadow-inner ring-1 ring-border/60"
        />
      ))}
    </div>
  );
}
