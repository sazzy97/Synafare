import React from 'react';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', ...props }) => {
  return (
    <div
      className={`rounded-2xl bg-white/5 animate-pulse ${className}`}
      {...props}
    />
  );
};

export const AssetCardSkeleton: React.FC = () => {
  return (
    <div className="border border-white/5 rounded-3xl overflow-hidden bg-gray-900/20 p-1 flex flex-col h-full">
      <Skeleton className="aspect-video w-full" />
      <div className="p-5 space-y-3 mt-auto">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-5 w-3/4" />
        <div className="flex justify-between items-center mt-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-8 rounded-xl" />
        </div>
      </div>
    </div>
  );
};
export default Skeleton;
