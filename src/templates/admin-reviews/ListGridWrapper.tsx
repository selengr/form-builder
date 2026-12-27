"use client";

import {
  createDefaultSearchBoxList,
  createServerActionFetcher,
  UnifiedListGridPage,
} from "@/components/unified-list-grid";
import AdminReviewsListCard from "./ListCard";
import AdminReviewsListCardSkeleton from "./ListCardSkeleton";
import {
  ADMIN_REVIEWS_LIST_QUERY_KEY,
  type AdminReviewsListItem,
} from "./types";

const API_URL = "/admin-reviews/reviews-main-list";

const SEARCH_QUERY_FILTER = {
  type: "ALL",
  status: "ALL",
  isCreatedSoloReport: "ALL",
  fieldOperation: "DSC",
};

const adminReviewsListFetcher = createServerActionFetcher<AdminReviewsListItem>(
  API_URL,
  {
    filterFieldMappings: [],
  },
);

export default function AdminReviewsListGridWrapper() {
  return (
    <UnifiedListGridPage<AdminReviewsListItem>
      config={{
        title: "رسیدگی به فرم‌ها",
        queryKey: ADMIN_REVIEWS_LIST_QUERY_KEY,
        textTotal: ["تعداد کل موارد بررسی", "عدد"],
        searchField: "name",
        disableFilter: true,
        hasSidebarFilter: false,
        backHref: "/",
      }}
      slots={{
        CardComponent: AdminReviewsListCard,
        SkeletonComponent: AdminReviewsListCardSkeleton,
      }}
      fetcher={adminReviewsListFetcher}
      searchBoxList={createDefaultSearchBoxList("name")}
      searchQueryFilter={SEARCH_QUERY_FILTER}
      skeletonHeaderName="تعداد کل موارد بررسی"
      loadingHasCreateBtn={false}
    />
  );
}
