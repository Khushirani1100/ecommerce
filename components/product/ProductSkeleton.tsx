export default function ProductSkeleton() {
    return (
      <div className="rounded-xl border p-4">
  
        <div className="h-60 animate-pulse rounded bg-gray-200" />
  
        <div className="mt-4 h-5 animate-pulse rounded bg-gray-200" />
  
        <div className="mt-3 h-5 w-1/2 animate-pulse rounded bg-gray-200" />
  
        <div className="mt-5 h-10 animate-pulse rounded bg-gray-200" />
  
      </div>
    );
  }