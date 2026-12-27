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
      <div className="flex flex-col gap-2 mt-1 sm:flex-row">
        <SkeletonBlock className="h-10 flex-1 rounded-xl" />
        <SkeletonBlock className="h-10 flex-1 rounded-xl" />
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
