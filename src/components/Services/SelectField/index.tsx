import { useId, useState } from "react";

import { SelectBoxButton } from "../../../baseComponents/SelectBoxButton";
import { Typography } from "../../../baseComponents/Typography";
import {
  type ISelectFieldModalProps,
  SelectFieldModal,
} from "../SelectFieldModal";
import styles from "./SelectField.module.css";

export interface ISelectFieldProps extends Omit<
  ISelectFieldModalProps,
  "onClose"
> {
  label: string;
  isDisabled?: boolean;
  errorText?: string;
}

export const SelectField = ({
  label,
  isDisabled = false,
  errorText,
  onConfirm,
  ...modalProps
}: ISelectFieldProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const errorId = useId();
  const { options, selected } = modalProps;

  return (
    <div className={styles.wrapper} data-testid="SelectField_WRAPPER">
      <SelectBoxButton
        labelText={label}
        modalValue={options.find(({ value }) => value === selected)?.label}
        disabled={isDisabled}
        error={!!errorText}
        aria-describedby={errorText ? errorId : undefined}
        isOpen={isOpen}
        handleClick={() => {
          setIsOpen(true);
        }}
      />
      {errorText && (
        <Typography
          tag="span"
          fontClass="caption1Regular"
          id={errorId}
          className={styles.errorText}
          data-testid="SelectField_ERROR"
        >
          {errorText}
        </Typography>
      )}
      {isOpen && (
        <SelectFieldModal
          {...modalProps}
          onConfirm={(value) => {
            onConfirm(value);
            setIsOpen(false);
          }}
          onClose={() => {
            setIsOpen(false);
          }}
        />
      )}
    </div>
  );
};
