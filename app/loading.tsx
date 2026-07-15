export default function Loading() {
    return (
      <div className="max-w-7xl mx-auto py-12">
  
        <div className="mb-8 h-10 w-64 rounded bg-gray-200 animate-pulse" />
  
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
  
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="border rounded-xl p-4"
            >
              <div className="h-56 rounded bg-gray-200 animate-pulse" />
  
              <div className="mt-4 h-5 rounded bg-gray-200 animate-pulse" />
  
              <div className="mt-3 h-5 w-1/2 rounded bg-gray-200 animate-pulse" />
  
              <div className="mt-4 h-10 rounded bg-gray-200 animate-pulse" />
            </div>
          ))}
  
        </div>
  
      </div>
    );
  }