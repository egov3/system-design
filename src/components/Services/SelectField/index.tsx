import { useState } from "react";

import { SelectBoxButton } from "../../../baseComponents/SelectBoxButton";
import {
  type ISelectFieldModalProps,
  SelectFieldModal,
} from "../SelectFieldModal";

export interface ISelectFieldProps extends Omit<
  ISelectFieldModalProps,
  "onClose"
> {
  label: string;
  isDisabled?: boolean;
  hintText?: string;
  isError?: boolean;
}

export const SelectField = ({
  label,
  isDisabled = false,
  hintText,
  isError,
  onConfirm,
  ...modalProps
}: ISelectFieldProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { options, selected } = modalProps;

  return (
    <>
      <SelectBoxButton
        labelText={label}
        modalValue={options.find(({ value }) => value === selected)?.label}
        disabled={isDisabled}
        isError={isError}
        hintText={hintText}
        isOpen={isOpen}
        handleClick={() => {
          setIsOpen(true);
        }}
      />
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
    </>
  );
};
