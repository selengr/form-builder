import { getAdminFormAction } from "@actions/admin-reviews/getAdminFormAction";
import AdminReviewFormError from "../form/AdminReviewFormError";
import AdminReviewSoloReportDesigner from "@/templates/admin-reviews/report/AdminReviewSoloReportDesigner";
import type { BuilderLogChangeStatusItem } from "@/templates/builder/logChangeStatus";

export const dynamic = "force-dynamic";

function parseLogChangeStatusList(raw: unknown): BuilderLogChangeStatusItem[] {
  if (!Array.isArray(raw)) return [];
  return raw as BuilderLogChangeStatusItem[];
}

export default async function AdminReviewReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const formBuilderId = Number(id);

  if (!Number.isFinite(formBuilderId)) {
    return <AdminReviewFormError message="شناسه فرم نامعتبر است" />;
  }

  const response = await getAdminFormAction(id);

  if (!response.success) {
    return <AdminReviewFormError message={response.message} />;
  }

  const data = response.data as Record<string, unknown>;
  const formName = typeof data.name === "string" ? data.name : undefined;
  const logChangeStatusList = parseLogChangeStatusList(data.logChangeStatusList);

  return (
    <AdminReviewSoloReportDesigner
      formBuilderId={formBuilderId}
      formName={formName}
      logChangeStatusList={logChangeStatusList}
    />
  );
}