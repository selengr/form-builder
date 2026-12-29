"use server";

import { api } from "@/services/axios/actionWapper";
import type { AdminReviewFormHandlingStatusEnum } from "@/templates/admin-reviews/form/adminReviewFormHandling";

export interface HandlingFormStatusPayload {
  formBuilderId: number;
  statusEnum: AdminReviewFormHandlingStatusEnum;
  adminReviewComment: string;
}

export async function handlingFormStatusAction(
  data: HandlingFormStatusPayload,
) {
  return api.post("/admin-reviews/handling-form-status", data);
}
