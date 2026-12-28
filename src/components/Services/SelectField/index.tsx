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
}

export const SelectField = ({
  label,
  isDisabled = false,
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
