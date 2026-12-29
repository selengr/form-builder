/** Known `data.langId` values from authorization ACL menu entries. */
export const MENU_ACL_LANG_ID = {
  management: "acl.psya.management.master",
  packaging: "acl.psya.packaging.master",
  survey: "acl.psya.survey.master",
  dataCollection: "acl.psya.admin.data-collection.master",
  dataCollectionFormulas: "acl.psya.admin.data-collection.formulas.master",
  userReports: "acl.psya.userreports.master",
  adminPackagingRequest: "acl.psya.admin.packagingRequest.master",
  /** Backend may use any of these for admin-reviews / بازبینی پیش از انتشار */
  adminReviewsCandidates: [
    "acl.psya.admin.reviews.master",
    "acl.psya.admin-reviews.master",
    "acl.psya.adminReviews.master",
    "acl.psya.reviews.master",
    "acl.psya.admin.review.master",
  ],
} as const;

export const ADMIN_REVIEWS_PATH = "/admin-reviews";