import {
  createContext,
  use,
  useState,
  type Dispatch,
  type OptionHTMLAttributes,
  type SelectHTMLAttributes,
  type SetStateAction,
} from "react";
import { FieldProvider, useFieldContext } from "./input/provider";
import { OverlayProvider, useOverlayContext } from "../overlay/OverlayProvider";
import { OverlayTrigger } from "../overlay/OverlayTrigger";
import OverlayContent from "../overlay/OverlayContent";
import { ChevronDown } from "lucide-react";
import { twMerge } from "tailwind-merge";

const SelectContext = createContext<SelectProvider | null>(null);
const useSelectContext = () => {
  const context = use(SelectContext);
  if (!context) {
    throw console.log("No select context");
  }
  return context;
};

export function Option({ children, value, className = "" }: OptionProperties) {
  const { close } = useOverlayContext();
  const { setSelected, name } = useSelectContext();
  const { setFieldtoFormData } = useFieldContext();
  return (
    <button
      name={`${name}Option`}
      className={twMerge(`block ${className}`)}
      onClick={() => {
        setSelected(children);
        setFieldtoFormData((previous) => {
          return { ...previous, value: value as string };
        });
        close();
      }}
    >
      {children}
    </button>
  );
}

function SelectInput({
  id,
  name,
  children,
  className = "",
  firstElement,
  defaultValue,
}: SelectProperties) {
  const [selected, setSelected] = useState<React.ReactNode>(null);
  const { isOpen } = useOverlayContext();
  const { fieldData, setFieldtoFormData } = useFieldContext();
  if (fieldData.value === "") {
    setFieldtoFormData((previous) => ({
      ...previous,
      value: defaultValue || "",
    }));
  }
  return (
    <>
      <OverlayTrigger
        id={id || `${name}Id`}
        className={twMerge(
          `border border-border p-1 rounded-md flex gap-1 items-center${className}`,
        )}
      >
        {selected === null ? firstElement : selected}
        <ChevronDown
          className={`${isOpen ? "rotate-180" : ""} ease-in-out duration-100`}
        />
      </OverlayTrigger>

      <OverlayContent
        id={id || `${name}contentId`}
        className={`flex flex-col bg-surface items-center border border-border rounded-md px-1 py-1`}
      >
        <SelectContext value={{ selected, setSelected, name }}>
          {children}
        </SelectContext>
      </OverlayContent>
    </>
  );
}

export function Select({
  name,
  label,
  children,
  firstElement,
  defaultValue,
  ...properties
}: SelectProperties) {
  if (!name)
    return (
      <OverlayProvider position="relative">
        <SelectInput
          name={name}
          label={label}
          firstElement={firstElement}
          defaultValue={defaultValue}
          {...properties}
        >
          {children}
        </SelectInput>
      </OverlayProvider>
    );
  return (
    <OverlayProvider position="relative">
      <FieldProvider name={name} label={label}>
        <SelectInput
          name={name}
          label={label}
          firstElement={firstElement}
          defaultValue={defaultValue}
          {...properties}
        >
          {children}
        </SelectInput>
      </FieldProvider>
    </OverlayProvider>
  );
}

interface OptionProperties extends Readonly<
  OptionHTMLAttributes<HTMLOptionElement>
> {
  readonly value: string | number | readonly string[];
  readonly children: React.ReactNode;
}

interface SelectProvider {
  name?: string;
  selected: React.ReactNode;
  setSelected: Dispatch<SetStateAction<React.ReactNode>>;
}

interface SelectProperties extends Readonly<
  SelectHTMLAttributes<HTMLSelectElement>
> {
  readonly defaultValue: string | number | readonly string[];
  readonly firstElement: React.ReactNode;
  readonly name?: string;
  readonly label?: string;
  readonly children?: React.ReactNode;
}
