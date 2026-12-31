import React, { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { MenuItem } from "../menuItem/MenuItem";
import { STATIC_LINKS } from "@/constants/staticLinks";
import { IMenuListProps, IMenuItemData } from "@/types/menus";

function pathMatchesMenuHref(pathname: string, href: string): boolean {
  if (!href || href === "#") return false;
  if (pathname === href) return true;
  return pathname.startsWith(`${href}/`);
}

const MenuList: React.FC<IMenuListProps> = ({ menuLinks, onItemClick }) => {
  const pathname = usePathname();
  const [expandedMenus, setExpandedMenus] = useState<Set<string | number>>(
    new Set(),
  );

  const sortedLinks = useMemo(() => {
    const serverLinks: IMenuItemData[] =
      menuLinks?.map((item) => ({
        id: item.id,
        title: item.text,
        icon: item.icon ?? "",
        link: item.a_attr?.href ?? "#",
        order: Number(item?.data?.depth ?? 0),
        isStatic: false,
        langId: item?.data?.langId,
      })) ?? [];

    const staticLinks: IMenuItemData[] = STATIC_LINKS.map((item) => ({
      id: item.id,
      title: item.title,
      icon: item.icon,
      link: item.link,
      order: item.order,
      isStatic: true,
    }));

    const byOrder = (a: IMenuItemData, b: IMenuItemData) => a.order - b.order;

    const langMap = new Map(serverLinks.map((i) => [i.langId, i]));

    const managementMaster = langMap.get("acl.psya.management.master");
    const assessmentsItem = langMap.get("acl.psya.packaging.master");
    const surveyItem = langMap.get("acl.psya.survey.master");
    const dataCollection = langMap.get(
      "acl.psya.admin.data-collection.master",
    );
    const userreportsItem = langMap.get("acl.psya.userreports.master");
    const adminPackagingRequestItem = langMap.get(
      "acl.psya.admin.packagingRequest.master",
    );
    const dataCollectionFormulasItem = langMap.get(
      "acl.psya.admin.data-collection.formulas.master",
    );
    const adminReviewsItem = langMap.get("acl.psya.admin.reviews.master");

    const linksWithHierarchy = serverLinks
      .map((item) => {
        if (managementMaster && item.id === managementMaster.id) {
          const children = (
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

          return { ...item, children };
        }
        return item;
      })
      .filter((item) => {
        if (!managementMaster) return true;

        return ![
          assessmentsItem?.id,
          surveyItem?.id,
          userreportsItem?.id,
          dataCollection?.id,
          dataCollectionFormulasItem?.id,
          adminPackagingRequestItem?.id,
          adminReviewsItem?.id,
        ].includes(item.id);
      });

    return [
      ...linksWithHierarchy.sort(byOrder),
      ...staticLinks.sort(byOrder),
    ];
  }, [menuLinks]);

  useEffect(() => {
    const management = sortedLinks.find(
      (item) => item.langId === "acl.psya.management.master",
    );
    if (!management?.children?.length) return;

    const childActive = management.children.some((child) =>
      pathMatchesMenuHref(pathname, child.link),
    );
    if (!childActive) return;

    setExpandedMenus((prev) => {
      if (prev.has(management.id)) return prev;
      const next = new Set(prev);
      next.add(management.id);
      return next;
    });
  }, [pathname, sortedLinks]);

  const handleToggle = (id: string | number) => {
    setExpandedMenus((prev) => {
      const newSet = new Set(prev);
      newSet.has(id) ? newSet.delete(id) : newSet.add(id);
      return newSet;
    });
  };

  return (
    <>
      {sortedLinks.map((item) => (
        <MenuItem
          key={item.id}
          id={item.id}
          href={item.link}
          icon={item.icon}
          title={item.title}
          onClick={onItemClick}
          hasChildren={!!item.children?.length}
          isExpanded={expandedMenus.has(item.id)}
          onToggle={() => handleToggle(item.id)}
          children={item.children}
        />
      ))}
    </>
  );
};

export default MenuList;