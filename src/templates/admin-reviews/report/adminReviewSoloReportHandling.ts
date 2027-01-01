export type AdminReviewSoloReportHandlingStatusEnum = "PUBLISHED" | "REVISION";

export type AdminReviewSoloReportHandlingAction = {
  statusEnum: AdminReviewSoloReportHandlingStatusEnum;
  label: string;
  modalTitle: string;
  confirmLabel: string;
  successToast: string;
  accent: string;
  softBg: string;
  borderColor: string;
  iconKey: "accept" | "revision";
};

export const ADMIN_REVIEW_SOLO_REPORT_HANDLING_ACTIONS: AdminReviewSoloReportHandlingAction[] =
  [
    {
      statusEnum: "PUBLISHED",
      label: "تایید",
      modalTitle: "تایید خرده‌گزارش",
      confirmLabel: "تایید نهایی",
      successToast: "خرده‌گزارش تایید و منتشر شد.",
      accent: "#1B7F4B",
      softBg: "#E8F7EF",
      borderColor: "#B8E6CC",
      iconKey: "accept",
    },
    {
      statusEnum: "REVISION",
      label: "نیاز به اصلاح",
      modalTitle: "نیاز به اصلاح خرده‌گزارش",
      confirmLabel: "ارسال برای اصلاح",
      successToast: "درخواست اصلاح خرده‌گزارش برای سازنده ارسال شد.",
      accent: "#B45309",
      softBg: "#FFF4E5",
      borderColor: "#FCD9A6",
      iconKey: "revision",
    },
  ];