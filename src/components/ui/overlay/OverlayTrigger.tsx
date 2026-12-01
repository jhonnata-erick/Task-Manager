import type { ButtonHTMLAttributes, DetailedHTMLProps } from "react";
import { useOverlayContext } from "./OverlayProvider";
interface OverlayTriggerProperties extends DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> {
  id?: string;
  children: React.ReactNode;
}

export const OverlayTrigger = ({
  id,
  children,
  className = "",
  onClick,
  ...properties
}: OverlayTriggerProperties) => {
  const { toggle, triggerRef } = useOverlayContext();
  return (
    <button
      {...properties}
      id={id}
      ref={triggerRef}
      type="button"
      className={`${className}`}
      onClick={(event) => {
        if (onClick) {
          onClick(event);
        }
        toggle();
      }}
    >
      {children}
    </button>
  );
};
