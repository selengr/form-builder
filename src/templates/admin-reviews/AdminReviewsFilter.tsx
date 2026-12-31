"use client";

import {
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import Image from "next/image";
import FilterIcon from "@/../public/images/home-page/filter-icon.svg";
import type {
  SearchQueryFilter,
  UnifiedListGridFilterMode,
} from "@/components/unified-list-grid";
import { formTypePersian } from "@/constants/formDictionaries";

const FORM_TYPES = [
  "ALL",
  "TEST",
  "QUESTION",
  "SURVEY",
  "COMPETITION",
  "PACKAGING",
] as const;

const FORM_BUILDER_STATUSES = [
  { value: "ALL", label: "همه" },
  { value: "ADMIN_PROCESSING", label: "در انتظار بررسی ادمین" },
  { value: "REVISION", label: "نیاز به بازبینی" },
  { value: "CREATE", label: "ایجاد شده" },
  { value: "READY_TO_PUBLISH", label: "آماده انتشار" },
] as const;

interface AdminReviewsFilterProps {
  mode: UnifiedListGridFilterMode;
  filter: SearchQueryFilter;
  onChange: React.Dispatch<React.SetStateAction<SearchQueryFilter>>;
  onApply: () => void;
  onReset: () => void;
}

export default function AdminReviewsFilter({
  mode,
  filter,
  onChange,
  onApply,
  onReset,
}: AdminReviewsFilterProps) {
  const isMobile = mode === "mobile";

  return (
    <div
      className={`flex w-full flex-col overflow-y-hidden ${
        isMobile ? "max-h-[70vh]" : "h-[calc(100vh-50px)]"
      }`}
    >
      <div className="w-full h-[52px] flex items-center justify-center gap-4 rounded-lg bg-[#F7F7FF] px-2 mb-4 shrink-0">
        <div className="flex items-center w-full justify-center gap-2">
          <Image
            src={FilterIcon}
            width={30}
            height={30}
            alt=""
            draggable={false}
            unoptimized
          />
          <p className="text-[16px] text-center font-bold text-[#161616]">
            فیلتر
          </p>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto pb-4 min-h-0"
        style={{ scrollbarWidth: "thin" }}
      >
        <div className="w-full flex flex-col justify-center gap-4 rounded-[20px] bg-[#F7F7FF] px-4 pt-4 pb-3 mb-4">
          <FormControl
            sx={{
              "& .MuiTypography-root": {
                fontSize: "14px",
                color: "#393939",
                fontWeight: 400,
              },
            }}
          >
            <FormLabel
              sx={{
                fontSize: "15px",
                color: "#161616",
                fontWeight: 700,
                mb: "8px",
                "&.Mui-focused": { color: "#161616" },
              }}
            >
              بر اساس نوع
            </FormLabel>
            <RadioGroup
              value={filter.type ?? "ALL"}
              onChange={(event) =>
                onChange((prev) => ({ ...prev, type: event.target.value }))
              }
            >
              {FORM_TYPES.map((typeKey) => (
                <FormControlLabel
                  key={typeKey}
                  value={typeKey}
                  control={<Radio />}
                  label={
                    typeKey === "ALL"
                      ? "همه"
                      : (formTypePersian[typeKey] ?? typeKey)
                  }
                />
              ))}
            </RadioGroup>
          </FormControl>
        </div>

        <div className="w-full flex flex-col justify-center gap-4 rounded-[20px] bg-[#F7F7FF] px-4 pt-4 pb-3 mb-4">
          <FormControl
            sx={{
              "& .MuiTypography-root": {
                fontSize: "14px",
                color: "#393939",
                fontWeight: 400,
              },
            }}
          >
            <FormLabel
              sx={{
                fontSize: "15px",
                color: "#161616",
                fontWeight: 700,
                mb: "8px",
                "&.Mui-focused": { color: "#161616" },
              }}
            >
              وضعیت رسیدگی
            </FormLabel>
            <RadioGroup
              value={filter.formBuilderStatus ?? "ALL"}
              onChange={(event) =>
                onChange((prev) => ({
                  ...prev,
                  formBuilderStatus: event.target.value,
                }))
              }
            >
              {FORM_BUILDER_STATUSES.map(({ value, label }) => (
                <FormControlLabel
                  key={value}
                  value={value}
                  control={<Radio />}
                  label={label}
                />
              ))}
            </RadioGroup>
          </FormControl>
        </div>

        <div className="w-full flex flex-col justify-center gap-4 rounded-[20px] bg-[#F7F7FF] px-4 pt-4 pb-3">
          <FormControl
            sx={{
              "& .MuiTypography-root": {
                fontSize: "14px",
                color: "#393939",
                fontWeight: 400,
              },
            }}
          >
            <FormLabel
              sx={{
                fontSize: "15px",
                color: "#161616",
                fontWeight: 700,
                mb: "8px",
                "&.Mui-focused": { color: "#161616" },
              }}
            >
              بر اساس زمان
            </FormLabel>
            <RadioGroup
              value={filter.fieldOperation ?? "DSC"}
              onChange={(event) =>
                onChange((prev) => ({
                  ...prev,
                  fieldOperation: event.target.value,
                }))
              }
            >
              <FormControlLabel
                value="DSC"
                control={<Radio />}
                label="جدیدترین"
              />
              <FormControlLabel
                value="ASC"
                control={<Radio />}
                label="قدیمی‌ترین"
              />
            </RadioGroup>
          </FormControl>
        </div>
      </div>

      <div className="sticky bottom-0 bg-white pt-4 pb-2 shrink-0">
        <div className="flex gap-4 items-center justify-between w-full">
          <Button
            sx={{
              height: "52px",
              bgcolor: "#1758BA",
              boxShadow: "none",
              borderRadius: "8px",
              color: "white",
              fontSize: "14px",
              fontWeight: 700,
              "&.MuiButtonBase-root:hover": {
                bgcolor: "#1758BA",
                boxShadow: "none",
              },
            }}
            fullWidth
            variant="contained"
            onClick={onApply}
          >
            اعمال فیلتر
          </Button>
          <Button
            sx={{
              height: "52px",
              bgcolor: "white",
              border: "1px solid #1758BA",
              boxShadow: "none",
              borderRadius: "8px",
              color: "#1758BA",
              fontSize: "14px",
              fontWeight: 700,
              "&.MuiButtonBase-root:hover": {
                bgcolor: "transparent",
                boxShadow: "none",
              },
            }}
            fullWidth
            variant="outlined"
            onClick={onReset}
          >
            حذف فیلتر
          </Button>
        </div>
      </div>
    </div>
  );
}
