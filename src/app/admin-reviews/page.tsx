import { Suspense } from "react";
import UnifiedListGridLayoutSkeleton from "@/components/unified-list-grid/UnifiedListGridLayoutSkeleton";
import AdminReviewsListCardSkeleton from "@/templates/admin-reviews/ListCardSkeleton";
import AdminReviewsListGridWrapper from "@/templates/admin-reviews/ListGridWrapper";

export const dynamic = "force-dynamic";

export default function AdminReviewsPage() {
  return (
    <Suspense
      fallback={
        <UnifiedListGridLayoutSkeleton
          title="رسیدگی به فرم‌ها"
          totalLabel="تعداد کل موارد بررسی"
          SkeletonComponent={AdminReviewsListCardSkeleton}
          hasSidebarFilter
        />
      }
    >
      <AdminReviewsListGridWrapper />
    </Suspense>
  );
}
