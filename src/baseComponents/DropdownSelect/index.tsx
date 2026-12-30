import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";
import { joinClasses } from "~utils/joinClasses";

import { EmptyState } from "../EmptyState";
import { RadioGroup } from "../RadioGroup";
import { SearchBar } from "../SearchBar";
import { SelectBoxButton } from "../SelectBoxButton";
import styles from "./DropdownSelect.module.css";

export interface IDropdownSelectItem {
  label: string;
  value: string;
  hintText?: string;
}

export interface IDropdownSelectProps extends ILangProps {
  labelText: string;
  name: string;
  options: IDropdownSelectItem[];
  selectedOption: string;
  setSelectedOption?: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
  isWithSearch?: boolean;
  isLoading?: boolean;
}

export const DropdownSelect = ({
  labelText,
  name,
  options,
  selectedOption,
  setSelectedOption,
  disabled = false,
  error = false,
  isWithSearch = false,
  isLoading = false,
  lang,
}: IDropdownSelectProps) => {
  const langDic = i18n.DropdownSelect;
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const selectedLabel =
    options.find((option) => option.value === selectedOption)?.label ?? "";

  const normalizedQuery = query.trim().toLowerCase();
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(normalizedQuery),
  );
  const emptyText =
    isLoading || options.length === 0
      ? langDic.NoResults[lang]
      : langDic.NothingFound[lang];

  const close = () => {
    setIsOpen(false);
    setQuery("");
  };

  const handleSelect = (value: string) => {
    setSelectedOption?.(value);
    close();
  };

  useLayoutEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      const wrapper = wrapperRef.current;
      const panel = panelRef.current;
      if (!wrapper || !panel) {
        return;
      }

      const { top, bottom, left, width } = wrapper.getBoundingClientRect();
      const openUp =
        panel.offsetHeight > window.innerHeight - bottom &&
        top > window.innerHeight - bottom;

      panel.style.left = `${left + 8}px`;
      panel.style.width = `${width - 16}px`;
      panel.style.top = openUp ? "" : `${bottom - 8}px`;
      panel.style.bottom = openUp ? `${window.innerHeight - top - 8}px` : "";
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !wrapperRef.current?.contains(target) &&
        !panelRef.current?.contains(target)
      ) {
        close();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={wrapperRef}
      className={styles.wrapper}
      data-testid="DropdownSelect_WRAPPER"
    >
      <SelectBoxButton
        labelText={labelText}
        modalValue={selectedLabel}
        disabled={disabled || !setSelectedOption}
        isError={error}
        isOpen={isOpen}
        handleClick={() => {
          if (isOpen) {
            close();
            return;
          }
          setIsOpen(true);
        }}
      />
      {isOpen &&
        createPortal(
          <div
            ref={panelRef}
            className={joinClasses(
              styles.panel,
              isWithSearch && styles.searchPanel,
            )}
            data-testid="DropdownSelect_PANEL"
          >
            {isWithSearch ? (
              <>
                <div
                  className={styles.searchWrapper}
                  data-testid="DropdownSelect_SEARCH"
                >
                  <SearchBar
                    lang={lang}
                    variant="base"
                    loading={isLoading}
                    debounceDelay={0}
                    handleOnChange={setQuery}
                  />
                </div>
                {!isLoading && filteredOptions.length > 0 ? (
                  <div
                    className={joinClasses(styles.list, styles.searchList)}
                    data-testid="DropdownSelect_LIST"
                  >
                    <RadioGroup
                      radioGroupItems={filteredOptions}
                      selectedOption={selectedOption}
                      setSelectedOption={handleSelect}
                      name={name}
                      legend={labelText}
                    />
                  </div>
                ) : (
                  <EmptyState
                    className={styles.empty}
                    description={emptyText}
                  />
                )}
              </>
            ) : (
              <div className={styles.list}>
                <RadioGroup
                  radioGroupItems={options}
                  selectedOption={selectedOption}
                  setSelectedOption={handleSelect}
                  name={name}
                  legend={labelText}
                />
              </div>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
};
