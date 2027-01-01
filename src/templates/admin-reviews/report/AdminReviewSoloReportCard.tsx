"use client";

import { ConditionCardOperator } from "@/templates/reports/condition/ConditionCardOperator";
import type { IGetCondition } from "@/types/conditionReportSolo";

export default function AdminReviewSoloReportCard({
  condition,
  index,
}: {
  condition: IGetCondition;
  index: number;
}) {
  return (
    <div className="bg-[#F7F7FF] gap-[3px] rounded-[8px] p-[10px] w-full">
      <div className="rounded-lg flex">
        <div className="flex flex-col justify-start items-center gap-[10px] pl-[10px] shrink-0">
          <div className="bg-white h-8 w-8 rounded-[10px] flex justify-center items-center text-sm font-semibold text-[#161616]">
            {index + 1}
          </div>
        </div>

        <div
          className={`rounded-lg p-[10px] flex justify-between w-full border border-[#1758BA] bg-[#fff] ${
            condition.invalid ? "opacity-80 border-[#CCC]" : ""
          }`}
        >
          <div className="flex justify-center items-center gap-[10px] w-full">
            <ConditionCardOperator condition={condition} />
          </div>
        </div>
      </div>
    </div>
  );
}