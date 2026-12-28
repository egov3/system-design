// src/baseComponents/SelectBoxButton/index.tsx
import { ChevronDownSmallIcon } from "@egov3/graphics/Basic/ChevronDownSmall";

import type { ILangProps } from "~interfaces/common";

import { joinClasses } from "~utils/joinClasses";

import { Typography } from "../Typography";
import styles from "./SelectBoxButton.module.css";

export interface ISelectBoxProps extends Partial<ILangProps> {
  labelText?: string;
  handleClick: () => void;
  disabled: boolean;
  error?: boolean;
  modalValue?: string;
  isOpen?: boolean;
  "aria-describedby"?: string;
}

export const SelectBoxButton = ({
  handleClick,
  labelText,
  disabled,
  error,
  modalValue,
  isOpen = false,
  "aria-describedby": ariaDescribedBy,
}: ISelectBoxProps) => {
  const hasValue = modalValue && modalValue.length > 0;

  return (
    <button
      type="button"
      data-testid="SelectBoxModal_BUTTON"
      className={styles.selectContainer}
      disabled={disabled}
      aria-expanded={isOpen}
      aria-describedby={ariaDescribedBy}
      onClick={handleClick}
    >
      <div data-testid="SelectBoxModal_TITLE" className={styles.labelWrapper}>
        <Typography
          tag="label"
          fontClass={hasValue ? "caption1Regular" : "body2Regular"}
          data-testid="SelectBoxModal_LABEL"
          className={joinClasses(
            styles.textOverflow,
            error ? styles.errorLabel : styles.label,
          )}
          aria-label={labelText}
        >
          {labelText}
        </Typography>

        {hasValue && (
          <Typography
            tag="span"
            fontClass="body2Regular"
            data-testid="SelectBoxModal_VALUE"
            className={joinClasses(styles.selectText, styles.textOverflow)}
            aria-label={modalValue}
          >
            {modalValue}
          </Typography>
        )}
      </div>
      {!disabled && (
        <ChevronDownSmallIcon
          aria-hidden={true}
          className={joinClasses(
            styles.chevronIcon,
            isOpen && styles.chevronIconOpen,
          )}
          fill="var(--icon-secondary-color)"
          data-testid="SelectBoxModal_CHEVRON_ICON"
        />
      )}
    </button>
  );
};
