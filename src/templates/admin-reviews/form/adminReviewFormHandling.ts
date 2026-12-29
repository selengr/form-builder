export type AdminReviewFormHandlingStatusEnum =
  | "ACCEPTED"
  | "REJECTED"
  | "REVISION";

export type AdminReviewFormHandlingAction = {
  statusEnum: AdminReviewFormHandlingStatusEnum;
  label: string;
  modalTitle: string;
  confirmLabel: string;
  accent: string;
  softBg: string;
  borderColor: string;
  iconKey: "accept" | "reject" | "revision";
};

export const ADMIN_REVIEW_FORM_HANDLING_ACTIONS: AdminReviewFormHandlingAction[] =
  [
    {
      statusEnum: "ACCEPTED",
      label: "تایید",
      modalTitle: "تایید فرم",
      confirmLabel: "تایید نهایی",
      accent: "#1B7F4B",
      softBg: "#E8F7EF",
      borderColor: "#B8E6CC",
      iconKey: "accept",
    },
    {
      statusEnum: "REJECTED",
      label: "رد",
      modalTitle: "رد فرم",
      confirmLabel: "رد فرم",
      accent: "#C62828",
      softBg: "#FDECEC",
      borderColor: "#F5C2C2",
      iconKey: "reject",
    },
    {
      statusEnum: "REVISION",
      label: "نیاز به بازبینی",
      modalTitle: "نیاز به بازبینی",
      confirmLabel: "ارسال برای بازبینی",
      accent: "#B45309",
      softBg: "#FFF4E5",
      borderColor: "#FCD9A6",
      iconKey: "revision",
    },
  ];
