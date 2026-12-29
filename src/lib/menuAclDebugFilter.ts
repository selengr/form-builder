import type { IACLItem } from "@/components/MiddleSidebar/type";
import {
  ADMIN_REVIEWS_PATH,
  MENU_ACL_LANG_ID,
} from "@/constants/menuAclLangIds";

export type MenuAclDebugPreset =
  | "psya-menus"
  | "management-related"
  | "admin-reviews"
  | "search";

export function menuItemsOnly(aclList: IACLItem[]): IACLItem[] {
  return aclList.filter((item) => item?.type === "menu");
}

function matchesAdminReviews(item: IACLItem): boolean {
  const langId = item.data?.langId ?? "";
  const href = item.a_attr?.href ?? "";
  const text = item.text ?? "";

  if (MENU_ACL_LANG_ID.adminReviewsCandidates.some((id) => langId === id)) {
    return true;
  }
  if (href.includes(ADMIN_REVIEWS_PATH)) return true;
  if (text.includes("بازبینی") || text.includes("رسیدگی")) return true;
  if (langId.toLowerCase().includes("review")) return true;

  return false;
}

function isManagementRelated(item: IACLItem): boolean {
  const langId = item.data?.langId ?? "";
  if (langId === MENU_ACL_LANG_ID.management) return true;
  if (langId.includes("acl.psya.") && !langId.includes("management.master")) {
    if (
      langId.includes("packaging") ||
      langId.includes("survey") ||
      langId.includes("userreports") ||
      langId.includes("data-collection") ||
      langId.includes("packagingRequest") ||
      langId.includes("review")
    ) {
      return true;
    }
  }
  return matchesAdminReviews(item);
}

export function filterAclMenuForDebug(
  aclList: IACLItem[],
  preset: MenuAclDebugPreset,
  searchQuery?: string,
): IACLItem[] {
  const menus = menuItemsOnly(aclList);

  switch (preset) {
    case "psya-menus":
      return menus.filter((item) =>
        item.data?.langId?.includes("acl.psya"),
      );
    case "management-related":
      return menus.filter(isManagementRelated);
    case "admin-reviews":
      return menus.filter(matchesAdminReviews);
    case "search": {
      const q = (searchQuery ?? "").trim().toLowerCase();
      if (!q) return menus.slice(0, 30);
      return menus.filter((item) => {
        const langId = (item.data?.langId ?? "").toLowerCase();
        const href = (item.a_attr?.href ?? "").toLowerCase();
        const text = (item.text ?? "").toLowerCase();
        return langId.includes(q) || href.includes(q) || text.includes(q);
      });
    }
    default:
      return menus;
  }
}

export type MenuAclDebugRow = {
  title: string;
  langId: string;
  href: string;
  depth: number;
  id: string;
};

export function toMenuAclDebugRows(items: IACLItem[]): MenuAclDebugRow[] {
  return items.map((item) => ({
    title: item.text ?? "",
    langId: item.data?.langId ?? "",
    href: item.a_attr?.href ?? "",
    depth: item.data?.depth ?? 0,
    id: String(item.id),
  }));
}

export function logMenuAclDebug(
  label: string,
  rows: MenuAclDebugRow[],
): void {
  if (typeof console === "undefined") return;
  console.group(`[menu-acl-debug] ${label} (${rows.length})`);
  console.table(rows);
  console.groupEnd();
}