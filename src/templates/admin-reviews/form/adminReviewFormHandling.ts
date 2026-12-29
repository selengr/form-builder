export type AdminReviewFormHandlingStatusEnum =
  | "READY_TO_PUBLISH"
  | "NOT_APPROVED"
  | "REVISION";

export type AdminReviewFormHandlingAction = {
  statusEnum: AdminReviewFormHandlingStatusEnum;
  label: string;
  modalTitle: string;
  confirmLabel: string;
  successToast: string;
  accent: string;
  softBg: string;
  borderColor: string;
  iconKey: "accept" | "reject" | "revision";
};

export const ADMIN_REVIEW_FORM_HANDLING_ACTIONS: AdminReviewFormHandlingAction[] =
  [
    {
      statusEnum: "READY_TO_PUBLISH",
      label: "تایید",
      modalTitle: "تایید فرم",
      confirmLabel: "تایید نهایی",
      successToast: "فرم تایید شد و آمادهٔ انتشار است.",
      accent: "#1B7F4B",
      softBg: "#E8F7EF",
      borderColor: "#B8E6CC",
      iconKey: "accept",
    },
    {
      statusEnum: "NOT_APPROVED",
      label: "عدم تایید",
      modalTitle: "عدم تایید فرم",
      confirmLabel: "ثبت عدم تایید",
      successToast: "عدم تایید فرم با موفقیت ثبت شد.",
      accent: "#C62828",
      softBg: "#FDECEC",
      borderColor: "#F5C2C2",
      iconKey: "reject",
    },
    {
      statusEnum: "REVISION",
      label: "نیاز به اصلاح",
      modalTitle: "نیاز به اصلاح",
      confirmLabel: "ارسال برای اصلاح",
      successToast: "درخواست اصلاح فرم برای سازنده ارسال شد.",
      accent: "#B45309",
      softBg: "#FFF4E5",
      borderColor: "#FCD9A6",
      iconKey: "revision",
    },
  ];