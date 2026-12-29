import { fetchListGridData } from "@actions/listGridActions";
import type {
  UnifiedListGridFetcher,
  UnifiedListGridFetchParams,
} from "@/components/unified-list-grid";
import { buildFilterRestrictions } from "@/components/unified-list-grid/utils/filterRestrictions";
import { applySearchValue } from "@/components/unified-list-grid/utils/searchBoxList";
import type { AdminReviewsListItem } from "./types";

const API_URL = "/admin-reviews/reviews-main-list";

const ADMIN_REVIEWS_FILTER_MAPPINGS = [
  { stateKey: "type", fieldName: "typeEnum" },
  { stateKey: "formBuilderStatus", fieldName: "formBuilderStatusEnum" },
] as const;

export const adminReviewsListFetcher: UnifiedListGridFetcher<
  AdminReviewsListItem
> = async ({
  pageParam,
  searchValue,
  searchBoxList,
  filterBoxList,
  searchQueryFilter,
}) => {
  const searchField =
    searchBoxList.find((item) => item.fieldOperation === "MATCH")?.fieldName ??
    "name";

  const updatedSearchBoxList = applySearchValue(
    searchBoxList,
    searchField,
    searchValue,
  );

  const filterRestrictions = buildFilterRestrictions(searchQueryFilter, [
    ...ADMIN_REVIEWS_FILTER_MAPPINGS,
  ]);

  const result = await fetchListGridData(
    { pageParam },
    [...updatedSearchBoxList, ...filterRestrictions],
    filterBoxList,
    API_URL,
    {
      type: "ALL",
      status: "ALL",
      isCreatedSoloReport: "ALL",
      fieldOperation: searchQueryFilter.fieldOperation ?? "DSC",
    },
  );

  if (!result.success) {
    return { success: false, message: result.message };
  }

  return {
    success: true,
    data: result.data as AdminReviewsListItem[],
    total: result.total,
  };
};
