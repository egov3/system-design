import { type JSX, useEffect, useId, useRef, useState } from "react";

import { DropdownMenu, type IDropdownMenuItem } from "../DropdownMenu";
import styles from "./DropdownMenuAction.module.css";

export interface IDropdownMenuActionProps {
  icon: JSX.Element;
  items: IDropdownMenuItem[];
  ariaLabel: string;
  disabled?: boolean;
}

export const DropdownMenuAction = ({
  icon,
  items,
  ariaLabel,
  disabled = false,
}: IDropdownMenuActionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownId = useId();

  if (disabled && isOpen) {
    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleMouseDown = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !wrapperRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }
      setIsOpen(false);
      if (wrapperRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const menuItems = items.map((item) => ({
    ...item,
    onClick: () => {
      setIsOpen(false);
      buttonRef.current?.focus();
      item.onClick();
    },
  }));

  return (
    <div
      ref={wrapperRef}
      className={styles.wrapper}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsOpen(false);
        }
      }}
      data-testid="DropdownMenuAction_WRAPPER"
    >
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={isOpen ? dropdownId : undefined}
        onClick={() => {
          setIsOpen((current) => !current);
        }}
        data-testid="DropdownMenuAction_BUTTON"
      >
        {icon}
      </button>
      {isOpen && (
        <div
          id={dropdownId}
          className={styles.dropdown}
          data-testid="DropdownMenuAction_DROPDOWN"
        >
          <DropdownMenu items={menuItems} />
        </div>
      )}
    </div>
  );
};
