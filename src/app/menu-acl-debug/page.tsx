import Link from "next/link";
import { fetchUserInfoServer } from "@actions/auth";
import MenuAclDebugLogger from "./MenuAclDebugLogger";
import {
  filterAclMenuForDebug,
  toMenuAclDebugRows,
  type MenuAclDebugPreset,
} from "@/lib/menuAclDebugFilter";

const PRESETS: { key: MenuAclDebugPreset; label: string }[] = [
  { key: "admin-reviews", label: "بازبینی / admin-reviews" },
  { key: "management-related", label: "مدیریت و ماژول‌های ادمین" },
  { key: "psya-menus", label: "همه منوهای acl.psya" },
  { key: "search", label: "جستجو" },
];

function parsePreset(value: string | undefined): MenuAclDebugPreset {
  if (value === "management-related") return "management-related";
  if (value === "psya-menus") return "psya-menus";
  if (value === "search") return "search";
  return "admin-reviews";
}

export default async function MenuAclDebugPage({
  searchParams,
}: {
  searchParams: Promise<{ preset?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const preset = parsePreset(sp.preset);
  const q = sp.q ?? "";

  const auth = await fetchUserInfoServer();

  if (!auth.isAuthenticated || !auth.userInfo?.aclList) {
    return (
      <div dir="rtl" className="mx-auto max-w-lg p-8 text-center">
        <p className="font-bold text-red-600 mb-4">لاگین نیستی یا منو لود نشد.</p>
        <Link href="/" className="text-[#1758BA] font-semibold">
          برو صفحهٔ اصلی و لاگین کن
        </Link>
      </div>
    );
  }

  const filtered = filterAclMenuForDebug(auth.userInfo.aclList, preset, q);
  const rows = toMenuAclDebugRows(filtered);
  const totalMenus = auth.userInfo.aclList.filter((i) => i.type === "menu").length;

  const buildHref = (nextPreset: MenuAclDebugPreset, nextQ?: string) => {
    const params = new URLSearchParams({ preset: nextPreset });
    if (nextQ) params.set("q", nextQ);
    return `/menu-acl-debug?${params.toString()}`;
  };

  return (
    <div dir="rtl" className="mx-auto max-w-4xl p-6 pb-16">
      <MenuAclDebugLogger preset={preset} rows={rows} />

      <h1 className="text-xl font-bold text-[#161616] mb-2">
        دیباگ منوی ACL (برای اسکرین‌شات)
      </h1>
      <p className="text-sm text-[#6F6F6F] mb-4 leading-relaxed">
        از {totalMenus} آیتم منو، این جدول فقط{" "}
        <strong>{rows.length}</strong> مورد را نشان می‌دهد. همان داده در
        Console هم با <code className="text-xs bg-[#F7F7FF] px-1 rounded">console.table</code>{" "}
        چاپ می‌شود (F12).
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {PRESETS.map((p) => (
          <Link
            key={p.key}
            href={buildHref(p.key, p.key === "search" ? q || "بازبینی" : undefined)}
            className={`rounded-xl px-3 py-2 text-sm font-semibold border ${
              preset === p.key
                ? "bg-[#1758BA] text-white border-[#1758BA]"
                : "bg-white text-[#393939] border-[#DDE1E6]"
            }`}
          >
            {p.label}
          </Link>
        ))}
      </div>

      {preset === "search" && (
        <form className="mb-4 flex gap-2" action="/menu-acl-debug" method="get">
          <input type="hidden" name="preset" value="search" />
          <input
            name="q"
            defaultValue={q}
            placeholder="مثلاً بازبینی یا admin-reviews یا langId"
            className="flex-1 rounded-xl border border-[#DDE1E6] px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#1758BA] text-white px-4 py-2 text-sm font-bold"
          >
            فیلتر
          </button>
        </form>
      )}

      <div className="overflow-hidden rounded-2xl border border-[#DDE1E6] bg-white">
        <table className="w-full text-sm">
          <thead className="bg-[#F8FAFC] text-[#6F6F6F]">
            <tr>
              <th className="p-3 text-right font-bold">عنوان</th>
              <th className="p-3 text-right font-bold">langId</th>
              <th className="p-3 text-right font-bold">href</th>
              <th className="p-3 text-right font-bold">depth</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-6 text-center text-[#6F6F6F]">
                  موردی با این فیلتر نیست — preset دیگر را امتحان کن یا در
                  جستجو «بازبینی» بزن.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="border-t border-[#EEF2F6]">
                  <td className="p-3 font-medium text-[#161616]">{row.title}</td>
                  <td className="p-3 font-mono text-xs break-all text-[#1758BA]">
                    {row.langId || "—"}
                  </td>
                  <td className="p-3 font-mono text-xs break-all">{row.href || "—"}</td>
                  <td className="p-3 text-center">{row.depth}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-[#9EA3AC]">
        برای منوی زیر «مدیریت»، همین <strong>langId</strong> و{" "}
        <strong>href</strong> را اسکرین‌شات یا کپی بفرست.
      </p>
    </div>
  );
}