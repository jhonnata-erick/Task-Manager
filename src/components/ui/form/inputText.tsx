import type { InputTextProperties } from "../../../types/formTypes";
import { FieldWrapper } from "./FieldWrapper";
import { Input } from "./input/input";
import { FieldProvider } from "./input/provider";

export const InputText = ({
  icon,
  name,
  label,
  fieldValidation,
  validateOnBlur,
  className,
  ...properties
}: Omit<InputTextProperties, "type" | "children">) => {
  return (
    <FieldProvider
      key={`${name}${label?.trim()}`}
      name={name}
      label={label}
      fieldValidation={fieldValidation}
    >
      <FieldWrapper>
        <Input
          {...properties}
          icon={icon}
          type="text"
          validateOnBlur={validateOnBlur}
          className={className}
        />
      </FieldWrapper>
    </FieldProvider>
  );
};
