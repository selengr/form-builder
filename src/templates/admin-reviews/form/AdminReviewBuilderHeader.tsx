"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { IoIosArrowForward } from "react-icons/io";
import useDesigner from "@/hooks/useDesigner";

export default function AdminReviewBuilderHeader({
  formTitle,
}: {
  formTitle: string;
}) {
  const router = useRouter();
  const { formName } = useDesigner();
  const title = formTitle || formName || "مشاهده فرم";

  return (
    <>
      <div
        dir="rtl"
        className="hidden lg:flex items-center justify-between w-full px-1 pb-3 pr-5 pt-1 shrink-0"
      >
        <h1 className="text-[16px] font-bold text-[#161616] truncate max-w-[325px]">
          {title}
        </h1>
        <Link
          href="/admin-reviews"
          className="text-[14px] font-bold text-[#1758BA] hover:underline shrink-0"
        >
          بازگشت به لیست
        </Link>
      </div>

      <div
        dir="rtl"
        className="flex lg:hidden items-center justify-between w-full px-1 pb-3 shrink-0 relative"
      >
        <button
          type="button"
          onClick={() => router.push("/admin-reviews")}
          className="flex items-center justify-center w-10 h-10 text-[#2A2A2A]"
          aria-label="بازگشت"
        >
          <IoIosArrowForward size={22} />
        </button>
        <h1 className="absolute left-1/2 -translate-x-1/2 text-[16px] font-bold text-[#2A2A2A] truncate max-w-[60%] text-center">
          {title}
        </h1>
        <div className="w-10" />
      </div>
    </>
  );
}
