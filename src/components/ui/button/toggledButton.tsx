import {
  useState,
  type ButtonHTMLAttributes,
  type DetailedHTMLProps,
  type MouseEvent,
  type ReactNode,
} from "react";

interface ToggledButtonProperties extends Omit<
  DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>,
  "onClick"
> {
  readonly actived: ReactNode;
  readonly inactived: ReactNode;
  readonly onClick: (
    event: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>,
    active: boolean,
  ) => void;
}
export function ToggledButton({
  actived,
  inactived,
  onClick,
  ...properties
}: Readonly<ToggledButtonProperties>) {
  const [active, setActive] = useState(false);
  return (
    <button
      {...properties}
      onClick={(event) => {
        setActive((previous) => !previous);
        if (onClick) onClick(event, active);
      }}
    >
      {active ? actived : inactived}
    </button>
  );
}
