import { getAdminFormAction } from "@actions/admin-reviews/getAdminFormAction";
import AdminReviewFormBuilderWrapper from "@/templates/admin-reviews/form/AdminReviewFormBuilderWrapper";
import AdminReviewFormError from "./AdminReviewFormError";

export const dynamic = "force-dynamic";

export default async function AdminReviewFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const response = await getAdminFormAction(id);

  if (!response.success) {
    return <AdminReviewFormError message={response.message} />;
  }

  return (
    <AdminReviewFormBuilderWrapper
      data={response.data as Record<string, unknown>}
    />
  );
}
