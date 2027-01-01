"use client";

import { useQuery } from "@tanstack/react-query";
import { getReportListAction } from "@actions/report/getReportListAction";
import type { IGetCondition } from "@/types/conditionReportSolo";
import ConditionSkeleton from "@/templates/reports/condition/ConditionSkeleton";
import AdminReviewSoloReportCard from "./AdminReviewSoloReportCard";

export default function AdminReviewSoloReportList({
  formBuilderId,
}: {
  formBuilderId: number;
}) {
  const { data, isPending, error } = useQuery({
    queryKey: ["AdminReview_Solo_Report_List", formBuilderId],
    queryFn: async () => {
      const res = await getReportListAction({
        formId: String(formBuilderId),
        admin: true,
      });
      if (!res.success) {
        throw new Error(res.message || "خطا در دریافت خرده‌گزارش");
      }
      return res.data.content ?? [];
    },
    staleTime: 0,
  });

  const conditions = (data ?? []) as IGetCondition[];

  if (isPending) {
    return (
      <div className="w-full flex justify-center py-4">
        <div className="w-full max-w-[500px]">
          <ConditionSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-center text-sm text-red-600 py-6">
        {error instanceof Error ? error.message : "خطا در بارگذاری"}
      </p>
    );
  }

  if (conditions.length === 0) {
    return (
      <p className="text-center text-sm text-[#6F6F6F] py-8">
        خرده‌گزارشی ثبت نشده است.
      </p>
    );
  }

  return (
    <div className="w-full overflow-y-auto flex justify-center">
      <div
        dir="rtl"
        className="w-full max-w-[500px] flex flex-col gap-3 pb-4"
      >
        {conditions.map((condition, index) => (
          <AdminReviewSoloReportCard
            key={condition.id}
            condition={condition}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}