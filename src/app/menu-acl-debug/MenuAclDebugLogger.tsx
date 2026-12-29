"use client";

import { useEffect } from "react";
import { logMenuAclDebug, type MenuAclDebugRow } from "@/lib/menuAclDebugFilter";

export default function MenuAclDebugLogger({
  preset,
  rows,
}: {
  preset: string;
  rows: MenuAclDebugRow[];
}) {
  useEffect(() => {
    logMenuAclDebug(preset, rows);
  }, [preset, rows]);

  return null;
}