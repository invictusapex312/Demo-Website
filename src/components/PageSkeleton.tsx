export function PageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="mx-auto max-w-[1280px] px-5 pt-16 pb-24 md:px-12 lg:px-16 md:pt-24"
    >
      <div className="shimmer-surface h-3 w-28 rounded-full" />
      <div className="mt-6 shimmer-surface h-14 w-3/4 max-w-[680px] rounded-sm md:h-20" />
      <div className="mt-4 shimmer-surface h-14 w-1/2 max-w-[440px] rounded-sm md:h-20" />
      <div className="mt-10 shimmer-surface h-5 w-full max-w-[480px] rounded-sm" />
      <div className="mt-3 shimmer-surface h-5 w-2/3 max-w-[360px] rounded-sm" />
      <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#D9DBD5] pt-12 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <div className="shimmer-surface h-56 w-56 rounded-full md:h-72 md:w-72" />
        </div>
        <div className="space-y-4 md:col-span-7 md:pt-6">
          <div className="shimmer-surface h-6 w-3/4 rounded-sm" />
          <div className="shimmer-surface h-4 w-full rounded-sm" />
          <div className="shimmer-surface h-4 w-5/6 rounded-sm" />
          <div className="shimmer-surface h-4 w-2/3 rounded-sm" />
        </div>
      </div>
    </div>
  );
}
