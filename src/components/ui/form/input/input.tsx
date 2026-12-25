import { twMerge } from "tailwind-merge";
import type { InputProperties } from "../../../../types/formTypes";
import { useFieldContext } from "./provider";
import type { ChangeEventHandler, FocusEventHandler, RefObject } from "react";

export function Input({
  icon,
  type,
  value,
  className,
  validateOnBlur,
  children,
  ...properties
}: InputProperties) {
  const { fieldKey, fieldData, setFieldtoFormData } = useFieldContext();

  const handleChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement> = (
    changeEvent,
  ) => {
    if (type === "file") {
      setFieldtoFormData((previous) => ({
        ...previous,
        files: changeEvent.target.files,
      }));
      return;
    }
    if (type === "radio") {
      const radio = fieldData.fieldRef.current as HTMLInputElement | null;
      if (radio && radio.checked) {
        setFieldtoFormData((previous) => ({
          ...previous,
          value: changeEvent.target.value,
        }));
      }
      return;
    }
    setFieldtoFormData((previous) => ({
      ...previous,
      value: changeEvent.target.value,
    }));
  };
  const handleFocus: FocusEventHandler<HTMLInputElement> = () => {
    setFieldtoFormData((previous) => ({
      ...previous,
      focused: true,
      hasFocused: false,
      error: false,
      errorMessage: null,
    }));
  };
  const handleBlur: FocusEventHandler<HTMLInputElement> = (blurEvent) => {
    if (!validateOnBlur) {
      setFieldtoFormData((previous) => ({
        ...previous,
        focused: false,
        hasFocused: true,
      }));
      return;
    }
    if (fieldData.validation) {
      const isValid = fieldData.validation(blurEvent.target.value);
      if (isValid !== true) {
        setFieldtoFormData((previous) => ({
          ...previous,
          focused: false,
          hasFocused: true,
          error: true,
          errorMessage: isValid,
        }));
      }
    }
  };
  return (
    <div
      className={twMerge(
        `flex gap-2 items-center ${className} ${fieldData.error ? "outline outline-danger hover:bg-danger-subtle" : ""} ${fieldData.focused ? "outline outline-border hover:bg-transparent" : ""} `,
      )}
    >
      {icon}
      <input
        {...properties}
        type={type}
        ref={fieldData.fieldRef as RefObject<HTMLInputElement>}
        className={`flex flex-1 focus:outline-0`}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        name={fieldKey}
        id={fieldKey + "Id"}
        value={value}
      />
      {children}
    </div>
  );
}
