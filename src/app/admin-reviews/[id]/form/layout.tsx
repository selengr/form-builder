import type { ReactNode } from "react";
import BuilderLayoutShell from "@/app/(builder)/builder/[id]/BuilderLayoutShell";
import { BuilderViewModeProvider } from "@/context/BuilderViewModeContext";

export default function AdminReviewFormLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <BuilderViewModeProvider isAdminReview>
      <BuilderLayoutShell>{children}</BuilderLayoutShell>
    </BuilderViewModeProvider>
  );
}
