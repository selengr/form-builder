import type { IServerMenuItem } from "@/types/menus";
import {
  resolveAdminReviewsMenuItem,
} from "@/components/MiddleSidebar/menuList/buildManagementMenu";
import { MENU_ACL_LANG_ID } from "@/constants/menuAclLangIds";
import type { IMenuItemData } from "@/types/menus";

const SESSION_FLAG = "psya_menu_acl_hint_logged_v1";

function isLogEnabled(): boolean {
  if (typeof window === "undefined") return false;
  if (process.env.NODE_ENV === "development") return true;
  return new URLSearchParams(window.location.search).get("menuAclLog") === "1";
}

function matchesMenuAclHint(item: IServerMenuItem): boolean {
  const langId = (item.data?.langId ?? "").toLowerCase();
  const href = (item.a_attr?.href ?? "").toLowerCase();
  const text = item.text ?? "";

  if (langId === MENU_ACL_LANG_ID.management) return true;
  if (langId.includes("review")) return true;
  if (href.includes("admin-review")) return true;
  if (text.includes("بازبینی")) return true;
  if (text.includes("پیش از انتشار")) return true;

  return false;
}

function toMenuItemData(item: IServerMenuItem): IMenuItemData {
  return {
    id: item.id,
    title: item.text,
    icon: item.icon ?? "",
    link: item.a_attr?.href ?? "#",
    order: Number(item.data?.depth ?? 0),
    langId: item.data?.langId,
  };
}

/** Dev-only: one console.table per tab session — filtered ACL rows for بازبینی / مدیریت. */
export function logMenuAclHintsOnce(menuLinks: IServerMenuItem[] | undefined) {
  if (!menuLinks?.length || !isLogEnabled()) return;
  if (typeof window !== "undefined" && sessionStorage.getItem(SESSION_FLAG)) {
    return;
  }

  const hints = menuLinks.filter(matchesMenuAclHint).map((item) => ({
    title: item.text,
    langId: item.data?.langId ?? "(none)",
    href: item.a_attr?.href ?? "(none)",
    depth: item.data?.depth,
    id: item.id,
  }));

  const serverLinks = menuLinks.map(toMenuItemData);
  const langMap = new Map(serverLinks.map((i) => [i.langId, i]));
  const resolved = resolveAdminReviewsMenuItem(langMap, serverLinks);
  const management = langMap.get(MENU_ACL_LANG_ID.management);

  console.info(
    "[menu-acl] فقط آیتم‌های مرتبط با «بازبینی» / «مدیریت» — برای اسکرین‌شات همین جدول را بفرست.",
  );
  if (hints.length > 0) {
    console.table(hints);
  } else {
    console.warn(
      "[menu-acl] هیچ آیتم فیلترشده‌ای نیست. در Network پاسخ find-user-loggedin-info را چک کن.",
    );
  }

  console.info("[menu-acl] تشخیص فرانت برای زیرمجموعه مدیریت:", {
    managementLangId: management?.langId ?? "NOT FOUND",
    resolvedAdminReviewsLangId: resolved?.langId ?? "NOT FOUND",
    resolvedAdminReviewsHref: resolved?.link ?? "NOT FOUND",
    nestedUnderManagement: Boolean(management && resolved),
  });

  if (typeof window !== "undefined") {
    sessionStorage.setItem(SESSION_FLAG, "1");
  }
}