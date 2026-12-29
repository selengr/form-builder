import React, { useEffect, useMemo, useState } from "react";
import { MenuItem } from "../menuItem/MenuItem";
import { STATIC_LINKS } from "@/constants/staticLinks";
import { logMenuAclHintsOnce } from "@/lib/logMenuAclHints";
import { IMenuListProps, IMenuItemData } from "@/types/menus";
import { applyManagementMenuHierarchy } from "./buildManagementMenu";

const MenuList: React.FC<IMenuListProps> = ({ menuLinks, onItemClick }) => {
  const [expandedMenus, setExpandedMenus] = useState<Set<string | number>>(
    new Set(),
  );

  useEffect(() => {
    logMenuAclHintsOnce(menuLinks);
  }, [menuLinks]);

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

    const linksWithHierarchy = applyManagementMenuHierarchy(serverLinks);

    return [
      ...linksWithHierarchy.sort(byOrder),
      ...staticLinks.sort(byOrder),
    ];
  }, [menuLinks]);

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
        >
          {item.children}
        </MenuItem>
      ))}
    </>
  );
};

export default MenuList;