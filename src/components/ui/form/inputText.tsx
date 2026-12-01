import type { InputTextProperties } from "../../../types/formTypes";
import { FieldWrapper } from "./fieldWrapper";
import { Input } from "./input/input";
import { FieldProvider } from "./input/provider";

export const InputText = ({
  name,
  label,
  fieldValidation,
  validateOnBlur,
  className,
  ...properties
}: Omit<InputTextProperties, "type" | "children">) => {
  return (
    <FieldProvider name={name} label={label} fieldValidation={fieldValidation}>
      <FieldWrapper>
        <Input
          {...properties}
          type="text"
          validateOnBlur={validateOnBlur}
          className={className}
        />
      </FieldWrapper>
    </FieldProvider>
  );
};
