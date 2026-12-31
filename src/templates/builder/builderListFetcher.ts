import { getBuilderListAction } from '@actions/builder/getBuilderListAction';
import {
  UnifiedListGridFetcher,
  UnifiedListGridFetchParams,
} from '@/components/unified-list-grid';
import { applySearchValue } from '@/components/unified-list-grid/utils/searchBoxList';
import { BuilderListItem } from './types';

export const builderListFetcher: UnifiedListGridFetcher<BuilderListItem> = async ({
  pageParam,
  searchValue,
  searchBoxList,
  filterBoxList,
  searchQueryFilter,
}: UnifiedListGridFetchParams) => {
  const searchField =
    searchBoxList.find((item) => item.fieldOperation === 'MATCH')?.fieldName ??
    'formSetting.name';

  const updatedSearchBoxList = applySearchValue(searchBoxList, searchField, searchValue);

  const result = await getBuilderListAction({
    pageParam,
    searchBoxList: updatedSearchBoxList,
    filterBoxList,
    searchQueryFilter: {
      type: searchQueryFilter.type ?? 'ALL',
      status: searchQueryFilter.status ?? 'ALL',
      isCreatedSoloReport: searchQueryFilter.isCreatedSoloReport ?? 'ALL',
      fieldOperation: searchQueryFilter.fieldOperation ?? 'DSC',
    },
  });

  if (!result.success) {
    return { success: false, message: result.message };
  }

  const rows = result.data as BuilderListItem[];
  if (typeof window !== 'undefined' && rows.length > 0) {
    console.groupCollapsed('[builder-list-card] /form/main-list — ردیف‌های صفحه (برای دیباگ فیلد لاگ)');
    console.log('تعداد:', rows.length);
    console.log('کلیدهای ردیف اول:', Object.keys(rows[0] as object));
    console.log('ردیف اول (خام):', rows[0]);
    console.log('همهٔ ردیف‌ها:', rows);
    console.groupEnd();
  }

  return {
    success: true,
    data: rows,
    total: result.total,
  };
};
