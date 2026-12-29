"use client";

const pulse = "animate-pulse";

function SkeletonBlock({ className = "" }: { className?: string }) {
  return <div className={`bg-gray-200 rounded-lg ${pulse} ${className}`} />;
}

function AdminReviewCardSkeleton() {
  return (
    <div
      dir="rtl"
      className="flex flex-col gap-3 w-full p-5 border border-[#DDE1E6] rounded-2xl bg-white shadow-sm"
    >
      <SkeletonBlock className="h-4 w-2/3 max-w-[220px]" />
      <SkeletonBlock className="h-4 w-1/4 max-w-[96px]" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-1 w-full">
        <SkeletonBlock className="h-[42px] rounded-xl" />
        <SkeletonBlock className="h-[42px] rounded-xl" />
        <SkeletonBlock className="h-[42px] rounded-xl" />
      </div>
    </div>
  );
}

export default function AdminReviewsListCardSkeleton() {
  return (
    <>
      {(["a", "b", "c", "d", "e"] as const).map((key) => (
        <AdminReviewCardSkeleton key={key} />
      ))}
    </>
  );
}
