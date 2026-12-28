import { useMemo, useState } from "react";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";
import { joinClasses } from "~utils/joinClasses";

import { BottomSheet } from "../../../baseComponents/BottomSheet";
import { EmptyState } from "../../../baseComponents/EmptyState";
import { Modal } from "../../../baseComponents/Modal";
import {
  type IRadioGroupItem,
  RadioGroup,
} from "../../../baseComponents/RadioGroup";
import { SearchBar } from "../../../baseComponents/SearchBar";
import styles from "./SelectFieldModal.module.css";

const LARGE_SHEET_MIN_OPTIONS = 10;

export interface ISelectFieldModalProps extends ILangProps {
  title: string;
  name: string;
  options: IRadioGroupItem[];
  selected: string;
  isWithSearch?: boolean;
  isFixedHeight?: boolean;
  isMobile?: boolean;
  emptyText?: string;
  confirmLabel?: string;
  onConfirm: (value: string) => void;
  onClose: () => void;
}

export const SelectFieldModal = ({
  title,
  name,
  options,
  selected,
  isWithSearch,
  isFixedHeight,
  isMobile = false,
  emptyText,
  confirmLabel,
  onConfirm,
  onClose,
  lang,
}: ISelectFieldModalProps) => {
  const [pending, setPending] = useState(selected);
  const [query, setQuery] = useState("");

  const filteredOptions = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return normalized
      ? options.filter((item) => item.label.toLowerCase().includes(normalized))
      : options;
  }, [options, query]);

  const isFixed = isFixedHeight && !isMobile;
  const footerButtons = [
    {
      text: confirmLabel ?? i18n.Common.Select[lang],
      onClick: () => onConfirm(pending),
      isDisabled:
        !pending || !filteredOptions.some((item) => item.value === pending),
      dataTestid: "SelectFieldModal_CONFIRM_BTN",
    },
  ];
  const content = (
    <div
      className={joinClasses(
        styles.modalBody,
        isWithSearch && styles.modalBodyWithSearch,
        isMobile && styles.sheetBody,
      )}
      data-testid="SelectFieldModal_MODAL"
    >
      {isWithSearch && (
        <div
          className={styles.searchWrapper}
          data-testid="SelectFieldModal_SEARCH"
        >
          <SearchBar
            lang={lang}
            variant="base"
            showClearButton={true}
            debounceDelay={0}
            handleOnChange={setQuery}
            handleOnClear={() => {
              setQuery("");
            }}
          />
        </div>
      )}
      <div
        className={joinClasses(
          styles.optionsWrapper,
          isFixed && styles.optionsWrapperFixed,
          (isFixed || isMobile) &&
            filteredOptions.length === 0 &&
            styles.optionsWrapperEmpty,
        )}
        data-testid="SelectFieldModal_OPTIONS"
      >
        {filteredOptions.length > 0 ? (
          <RadioGroup
            name={name}
            legend={title}
            radioGroupItems={filteredOptions}
            selectedOption={pending}
            setSelectedOption={setPending}
          />
        ) : (
          <EmptyState
            description={emptyText ?? i18n.SelectFieldModal.NoResults[lang]}
          />
        )}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <BottomSheet
        title={title}
        variant={
          isWithSearch || options.length >= LARGE_SHEET_MIN_OPTIONS
            ? "large"
            : "small"
        }
        setIsOpen={onClose}
        footerButtons={footerButtons}
        isInPortal={true}
        lang={lang}
      >
        {content}
      </BottomSheet>
    );
  }

  return (
    <Modal
      lang={lang}
      variant="small"
      isOpen={true}
      setIsOpen={onClose}
      isContentScroll={true}
      header={{ title, isClosable: true }}
      footerButtons={footerButtons}
    >
      {content}
    </Modal>
  );
};
