import { createContext, use, useRef, useState } from "react";
import { useFormContext } from "../formProvider";
import type {
  FieldProperties,
  FieldProviderProperties,
} from "../../../../types/formTypes";

interface FieldContext {
  fieldKey: string;
  fieldData: FieldProperties;
  setFieldtoFormData: (
    update: FieldProperties | ((previous: FieldProperties) => FieldProperties),
  ) => void;
}
const FieldContext = createContext<FieldContext | null>(null);

export const useFieldContext = () => {
  const context = use(FieldContext);
  if (!context) {
    throw new Error("no input context");
  }
  return context;
};

export function FieldProvider({
  name,
  label,
  fieldValidation,
  children,
}: FieldProviderProperties) {
  const { formDataRef, setFormData } = useFormContext();
  const formData = formDataRef.current;

  const inputReference = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const initialValue: FieldProperties = {
    label: label,
    value: "",
    files: null,
    fieldRef: inputReference,
    hasFocused: false,
    focused: false,
    error: false,
    errorMessage: null,
    validation: fieldValidation,
  };
  if (!formData[name]) {
    setFormData({ ...formData, [name]: initialValue });
  }

  const fieldKey = name;

  const [fieldData, setFieldData] = useState<FieldProperties>(
    formData[name] || initialValue,
  );
  const setFieldError = (message: string) =>
    setFieldData({ ...fieldData, error: true, errorMessage: message });
  setFormData((previous) => {
    if (!previous[fieldKey].setFieldError)
      return {
        ...previous,
        [fieldKey]: { ...previous[fieldKey], setFieldError: setFieldError },
      };
    return previous;
  });
  const setFieldtoFormData: (
    update: FieldProperties | ((previous: FieldProperties) => FieldProperties),
  ) => void = (update) => {
    if (typeof update === "function") {
      setFieldData((previous) => {
        setFormData((last) => {
          return { ...last, [name]: update(previous) };
        });
        return update(previous);
      });
    } else {
      setFieldData(update);
      setFormData((previous) => ({ ...previous, [name]: update }));
    }
  };
  return (
    <FieldContext value={{ fieldKey, fieldData, setFieldtoFormData }}>
      {children}
    </FieldContext>
  );
}
