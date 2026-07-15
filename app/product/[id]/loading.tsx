export default function Loading() {
    return (
      <div className="mx-auto max-w-7xl animate-pulse py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="h-[500px] rounded bg-gray-200" />
          <div className="space-y-5">
            <div className="h-8 w-40 rounded bg-gray-200" />
            <div className="h-12 rounded bg-gray-200" />
            <div className="h-6 w-32 rounded bg-gray-200" />
            <div className="h-40 rounded bg-gray-200" />
            <div className="h-12 rounded bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }