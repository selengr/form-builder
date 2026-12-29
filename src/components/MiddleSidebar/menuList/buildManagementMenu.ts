import {
  ADMIN_REVIEWS_PATH,
  MENU_ACL_LANG_ID,
} from "@/constants/menuAclLangIds";
import type { IMenuItemData } from "@/types/menus";

function byOrder(a: IMenuItemData, b: IMenuItemData) {
  return a.order - b.order;
}

export function resolveAdminReviewsMenuItem(
  langMap: Map<string | undefined, IMenuItemData>,
  serverLinks: IMenuItemData[],
): IMenuItemData | undefined {
  for (const langId of MENU_ACL_LANG_ID.adminReviewsCandidates) {
    const item = langMap.get(langId);
    if (item) return item;
  }

  return serverLinks.find((item) => {
    const href = item.link ?? "";
    return (
      href.includes(ADMIN_REVIEWS_PATH) ||
      href.replace(/\/$/, "") === ADMIN_REVIEWS_PATH
    );
  });
}

/** Nests ACL admin modules under «مدیریت» and hides them from the root list. */
export function applyManagementMenuHierarchy(
  serverLinks: IMenuItemData[],
): IMenuItemData[] {
  const langMap = new Map(serverLinks.map((i) => [i.langId, i]));

  const managementMaster = langMap.get(MENU_ACL_LANG_ID.management);
  const assessmentsItem = langMap.get(MENU_ACL_LANG_ID.packaging);
  const surveyItem = langMap.get(MENU_ACL_LANG_ID.survey);
  const dataCollection = langMap.get(MENU_ACL_LANG_ID.dataCollection);
  const userreportsItem = langMap.get(MENU_ACL_LANG_ID.userReports);
  const adminPackagingRequestItem = langMap.get(
    MENU_ACL_LANG_ID.adminPackagingRequest,
  );
  const dataCollectionFormulasItem = langMap.get(
    MENU_ACL_LANG_ID.dataCollectionFormulas,
  );
  const adminReviewsItem = resolveAdminReviewsMenuItem(langMap, serverLinks);

  const managementChildIds = new Set<string | number>();

  const managementChildren = (
    [
      assessmentsItem,
      surveyItem,
      userreportsItem,
      dataCollection,
      dataCollectionFormulasItem,
      adminPackagingRequestItem,
      adminReviewsItem,
    ].filter(Boolean) as IMenuItemData[]
  ).sort(byOrder);

  for (const child of managementChildren) {
    managementChildIds.add(child.id);
  }

  const linksWithHierarchy = serverLinks.map((item) => {
    if (managementMaster && item.id === managementMaster.id) {
      return { ...item, children: managementChildren };
    }
    return item;
  });

  if (!managementMaster) {
    return linksWithHierarchy;
  }

  return linksWithHierarchy.filter((item) => !managementChildIds.has(item.id));
}