"use server";

import { api } from "@/services/axios/actionWapper";

import type { AdminReviewSoloReportHandlingStatusEnum } from "@/templates/admin-reviews/report/adminReviewSoloReportHandling";

export async function handlingSoloReportAction(data: {
  formBuilderId: number;
  statusEnum: AdminReviewSoloReportHandlingStatusEnum;
  adminReviewComment: string;
}) {
  return api.post("/admin-reviews/handling-solo-report", data);
}