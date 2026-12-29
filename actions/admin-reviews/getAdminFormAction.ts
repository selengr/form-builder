"use server";

import { api } from "@/services/axios/actionWapper";

export async function getAdminFormAction(id: string) {
  return api.get(`/admin/form/${id}`);
}
