"use client";

import { useCallback, useState } from "react";
import {
  createDefaultSearchBoxList,
  type SearchQueryFilter,
  type UnifiedListGridFilterSlotProps,
  UnifiedListGridPage,
} from "@/components/unified-list-grid";
import AdminReviewsFilter from "./AdminReviewsFilter";
import { adminReviewsListFetcher } from "./adminReviewsListFetcher";
import AdminReviewsListCard from "./ListCard";
import AdminReviewsListCardSkeleton from "./ListCardSkeleton";
import {
  ADMIN_REVIEWS_LIST_QUERY_KEY,
  type AdminReviewsListItem,
} from "./types";

const DEFAULT_FILTER: SearchQueryFilter = {
  type: "ALL",
  formBuilderStatus: "ALL",
  fieldOperation: "DSC",
};

export default function AdminReviewsListGridWrapper() {
  const [draftFilter, setDraftFilter] =
    useState<SearchQueryFilter>(DEFAULT_FILTER);
  const [appliedFilter, setAppliedFilter] =
    useState<SearchQueryFilter>(DEFAULT_FILTER);

  const syncDraftFromApplied = useCallback(() => {
    setDraftFilter(appliedFilter);
  }, [appliedFilter]);

  const FilterSlot = useCallback(
    ({
      mode,
      closeMobileFilter,
      refreshList,
    }: UnifiedListGridFilterSlotProps) => {
      const isMobile = mode === "mobile";
      const filter = isMobile ? draftFilter : appliedFilter;

      const handleChange: React.Dispatch<
        React.SetStateAction<SearchQueryFilter>
      > = (updater) => {
        if (isMobile) {
          setDraftFilter(updater);
          return;
        }
        setAppliedFilter((prev) =>
          typeof updater === "function" ? updater(prev) : updater,
        );
      };

      const handleApply = () => {
        if (isMobile) {
          setAppliedFilter(draftFilter);
          closeMobileFilter();
          return;
        }
        setAppliedFilter(filter);
        refreshList();
      };

      const handleReset = () => {
        setDraftFilter(DEFAULT_FILTER);
        setAppliedFilter(DEFAULT_FILTER);
        if (isMobile) {
          closeMobileFilter();
          return;
        }
        refreshList();
      };

      return (
        <AdminReviewsFilter
          mode={mode}
          filter={filter}
          onChange={handleChange}
          onApply={handleApply}
          onReset={handleReset}
        />
      );
    },
    [appliedFilter, draftFilter],
  );

  return (
    <UnifiedListGridPage<AdminReviewsListItem>
      config={{
        title: "رسیدگی به فرم‌ها",
        queryKey: ADMIN_REVIEWS_LIST_QUERY_KEY,
        textTotal: ["تعداد کل موارد بررسی", "عدد"],
        searchField: "name",
        searchMode: "debounced",
        hasSidebarFilter: true,
        backHref: "/",
        onMobileFilterOpen: syncDraftFromApplied,
      }}
      slots={{
        CardComponent: AdminReviewsListCard,
        SkeletonComponent: AdminReviewsListCardSkeleton,
        FilterComponent: FilterSlot,
      }}
      fetcher={adminReviewsListFetcher}
      searchBoxList={createDefaultSearchBoxList("name")}
      searchQueryFilter={appliedFilter}
      skeletonHeaderName="تعداد کل موارد بررسی"
      loadingHasCreateBtn={false}
    />
  );
}
