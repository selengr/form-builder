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
  const Icon = getLogChangeMsgTypeMeta(msgType).icon;

  return <Icon size={size} color={color} aria-hidden />;
}