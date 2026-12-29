// src/baseComponents/SelectBoxButton/index.tsx
import { ChevronDownSmallIcon } from "@egov3/graphics/Basic/ChevronDownSmall";
import { useId } from "react";

import type { ILangProps } from "~interfaces/common";

import { joinClasses } from "~utils/joinClasses";

import { Typography } from "../Typography";
import styles from "./SelectBoxButton.module.css";

export interface ISelectBoxProps extends Partial<ILangProps> {
  labelText?: string;
  handleClick: () => void;
  disabled: boolean;
  /** @deprecated use isError */
  error?: boolean;
  isError?: boolean;
  modalValue?: string;
  isOpen?: boolean;
  hintText?: string;
}

export const SelectBoxButton = ({
  handleClick,
  labelText,
  disabled,
  error,
  isError = error,
  modalValue,
  isOpen = false,
  hintText,
}: ISelectBoxProps) => {
  const hintId = useId();
  const hasValue = modalValue && modalValue.length > 0;

  const button = (
    <button
      type="button"
      data-testid="SelectBoxModal_BUTTON"
      className={styles.selectContainer}
      disabled={disabled}
      aria-expanded={isOpen}
      aria-describedby={hintText ? hintId : undefined}
      onClick={handleClick}
    >
      <div data-testid="SelectBoxModal_TITLE" className={styles.labelWrapper}>
        <Typography
          tag="label"
          fontClass={hasValue ? "caption1Regular" : "body2Regular"}
          data-testid="SelectBoxModal_LABEL"
          className={joinClasses(
            styles.textOverflow,
            isError ? styles.errorLabel : styles.label,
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
      <ChevronDownSmallIcon
        aria-hidden={true}
        className={joinClasses(
          styles.chevronIcon,
          isOpen && styles.chevronIconOpen,
        )}
        fill={
          disabled
            ? "var(--icon-disabled-color)"
            : "var(--icon-secondary-color)"
        }
        data-testid="SelectBoxModal_CHEVRON_ICON"
      />
    </button>
  );

  return (
    <div className={styles.wrapper} data-testid="SelectBoxModal_WRAPPER">
      {button}
      {hintText && (
        <Typography
          tag="span"
          fontClass="caption1Regular"
          id={hintId}
          className={isError ? styles.errorHint : styles.hintText}
          data-testid="SelectBoxModal_HINT"
        >
          {hintText}
        </Typography>
      )}
    </div>
  );
};
