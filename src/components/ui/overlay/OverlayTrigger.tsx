import { useOverlayContext } from "./OverlayProvider";
import type { ButtonProperties } from "../button/button";
import Button from "../button/button";
export interface OverlayTriggerProperties extends ButtonProperties {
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
    <Button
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
    </Button>
  );
};
