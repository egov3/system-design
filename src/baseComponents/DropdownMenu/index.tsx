import type { JSX } from "react";

import { Typography } from "../Typography";
import styles from "./DropdownMenu.module.css";

export interface IDropdownMenuItem {
  icon: JSX.Element;
  text: string;
  onClick: () => void;
  disabled?: boolean;
}

export interface IDropdownMenuProps {
  items: IDropdownMenuItem[];
}

export const DropdownMenu = ({ items }: IDropdownMenuProps) => {
  if (!items.length) {
    return null;
  }

  return (
    <div className={styles.menu} data-testid="DropdownMenu_WRAPPER">
      {items.map(({ icon, text, onClick, disabled = false }) => (
        <button
          type="button"
          className={styles.item}
          disabled={disabled}
          key={text}
          onClick={onClick}
          data-testid="DropdownMenu_ITEM"
        >
          <span
            className={styles.icon}
            aria-hidden="true"
            data-testid="DropdownMenu_ICON"
          >
            {icon}
          </span>
          <Typography
            data-testid="DropdownMenu_TEXT"
            tag="span"
            fontClass="body3Medium"
          >
            {text}
          </Typography>
        </button>
      ))}
    </div>
  );
};
