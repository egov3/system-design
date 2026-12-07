import { type JSX } from "react";

import { Typography } from "../Typography";
import styles from "./DropDownMenu.module.css";
export interface IDropDownMenuItem {
  icon: JSX.Element;
  text: string;
  onClick: () => void;
  disabled?: boolean;
}

export interface IDropDownMenuProps {
  items: IDropDownMenuItem[];
}

export const DropDownMenu = ({ items }: IDropDownMenuProps) => (
  <div className={styles.menu} data-testid="DropDownMenu_WRAPPER">
    {items.map(({ icon, text, onClick, disabled = false }) => (
      <button
        type="button"
        className={styles.item}
        disabled={disabled}
        key={text}
        onClick={onClick}
        data-testid="DropDownMenu_ITEM"
      >
        {icon}
        <Typography
          data-testid="DropDownMenu_TEXT"
          tag="span"
          fontClass="body3Medium"
        >
          {text}
        </Typography>
      </button>
    ))}
  </div>
);
