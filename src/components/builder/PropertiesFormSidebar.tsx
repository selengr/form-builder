import { memo } from "react";
import { useBuilderViewMode } from "@/context/BuilderViewModeContext";
import useSelectedElement from "@/hooks/useSelectedElement";
import {
  type ElementsType,
  type FormElementInstance,
  FormElements,
} from "@/types/FormElements";

const PropertiesFormSidebar = memo(function PropertiesFormSidebar() {
  const { isAdminReview } = useBuilderViewMode();
  const selectedElement = useSelectedElement();

  if (!selectedElement?.fieldElement?.questionType) return null;

  const PropertiesForm =
    FormElements[selectedElement.fieldElement.questionType as ElementsType]
      .propertiesComponent;

  return (
    <div
      dir="rtl"
      className={`flex flex-col w-full ${isAdminReview ? "pointer-events-none select-none opacity-[0.92]" : ""}`}
    >
      <PropertiesForm
        elementInstance={selectedElement.fieldElement as FormElementInstance}
      />
    </div>
  );
});

export default PropertiesFormSidebar;
