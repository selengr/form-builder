import type { TFormType } from "@/constants/formDictionaries";

export const ADMIN_REVIEWS_LIST_QUERY_KEY = "admin_reviews_list";

export type AdminReviewFormBuilderStatusEnum =
  | "CREATE"
  | "PUBLISH"
  | "UN_PUBLISH"
  | "READY_TO_PUBLISH"
  | "ADMIN_PROCESSING"
  | "REVISION"
  | string;

export type AdminReviewSoloReportStatusEnum =
  | "CREATE"
  | "PUBLISH"
  | "REVISION"
  | string;

export interface AdminReviewFormPublishSetting {
  publicationPublicMethod: boolean;
  publicLink: string | null;
  capacityPublicLink: number;
  publicationMainPageMethod: boolean;
  privateLink: string | null;
  showReportForResponder: boolean;
}

export interface AdminReviewsListItem {
  id: number;
  name: string;
  type: TFormType | string;
  formBuilderStatusEnum: AdminReviewFormBuilderStatusEnum;
  soloReportStatusEnum: AdminReviewSoloReportStatusEnum;
  isIndividualsAccepted: boolean | null;
  formSettingModel: unknown | null;
  formPublishSetting: AdminReviewFormPublishSetting;
  showReportForResponder: boolean | null;
  isCreatedSoloReport: boolean | null;
  ratio: number | null;
}
