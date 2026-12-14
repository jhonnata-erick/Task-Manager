import type { DetailedHTMLProps, InputHTMLAttributes, RefObject } from "react";

export interface FieldProperties {
  label?: string;
  value: fieldValue;
  files?: FileList | null;
  fieldRef: RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
  hasFocused: boolean;
  focused: boolean;
  error: boolean;
  errorMessage: string | null;
  validation?: (value: fieldValue) => true | string;
}
export type fieldValue = string | number | readonly string[] | Date;
export interface FieldProviderProperties {
  readonly children: React.ReactNode;
  readonly name: string;
  readonly label?: string;
  readonly fieldValidation?: (value: fieldValue) => true | string;
}
export interface InputProperties extends Readonly<
  Omit<
    DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
    "onChange" | "onFocus" | "onBlur" | "style" | "ref" | "name"
  >
> {
  readonly validateOnBlur?: boolean;
}

export type InputTextProperties = InputProperties & FieldProviderProperties;
