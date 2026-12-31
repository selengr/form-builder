"use client";

import { getLogChangeMsgTypeMeta } from "./logChangeStatus";

type ReviewLogTypeIconProps = {
  msgType: string;
  /** هم‌اندازه آیکن‌های کارت لیست (۲۴) */
  size?: number;
  color?: string;
};

export default function ReviewLogTypeIcon({
  msgType,
  size = 24,
  color = "#424242",
}: ReviewLogTypeIconProps) {
  const meta = getLogChangeMsgTypeMeta(msgType);
  const Icon = meta.icon;

  return <Icon size={size} color={color} aria-hidden title={meta.label} />;
}