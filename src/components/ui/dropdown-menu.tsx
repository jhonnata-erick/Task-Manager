import { useId, type ButtonHTMLAttributes, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { twMerge } from "tailwind-merge";
import OverlayContent from "./overlay/OverlayContent";
import { OverlayProvider, useOverlayContext } from "./overlay/OverlayProvider";
import { OverlayTrigger } from "./overlay/OverlayTrigger";

export function DropdownOption({
  children,
  className = "",
  onClick,
  type = "button",
  ...properties
}: DropdownOptionProperties) {
  const { close } = useOverlayContext();

  return (
    <button
      type={type}
      className={twMerge("block", className)}
      onClick={(event) => {
        onClick?.(event);
        close();
      }}
      {...properties}
    >
      {children}
    </button>
  );
}

function DropdownMenuContent({
  id,
  children,
  className = "",
  contentClassName = "",
  firstElement,
  ...properties
}: DropdownMenuProperties) {
  const { isOpen } = useOverlayContext();
  const generatedId = useId().replaceAll(":", "");
  const triggerId = id ?? `dropdown-trigger-${generatedId}`;
  const contentId = id ? `${id}-content` : `dropdown-content-${generatedId}`;

  return (
    <>
      <OverlayTrigger
        id={triggerId}
        className={twMerge(
          "border border-border p-1 rounded-md flex gap-1 items-center",
          className,
        )}
        {...properties}
      >
        {firstElement}
        <ChevronDown
          className={`${isOpen ? "rotate-180" : ""} ease-in-out duration-100`}
        />
      </OverlayTrigger>

      <OverlayContent
        id={contentId}
        className={twMerge(
          "flex flex-col bg-surface items-center border border-border rounded-md px-1 py-1",
          contentClassName,
        )}
      >
        {children}
      </OverlayContent>
    </>
  );
}

export function DropdownMenu({
  children,
  firstElement,
  ...properties
}: DropdownMenuProperties) {
  return (
    <OverlayProvider position="relative">
      <DropdownMenuContent firstElement={firstElement} {...properties}>
        {children}
      </DropdownMenuContent>
    </OverlayProvider>
  );
}

interface DropdownOptionProperties extends Readonly<
  ButtonHTMLAttributes<HTMLButtonElement>
> {
  readonly children: ReactNode;
}

interface DropdownMenuProperties extends Readonly<
  ButtonHTMLAttributes<HTMLButtonElement>
> {
  readonly firstElement: ReactNode;
  readonly children?: ReactNode;
  readonly contentClassName?: string;
}
