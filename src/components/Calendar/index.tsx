import type { Dispatch, SetStateAction } from "react";

import { useState } from "react";

import type {
  ISelectedPeriod,
  TCalendarMode,
  TPeriodKeys,
} from "~interfaces/Calendar";
import type { ILangProps } from "~interfaces/common";

import { Modal } from "~baseComponents";
import { PERIOD_KEYS } from "~constants/calendar";
import { i18n } from "~constants/i18n";
import {
  getCalendarPeriodFallbackVisibleDate,
  isCalendarDateAfter,
  isCalendarDateBefore,
  isCalendarPeriodWithinLimit,
  normalizeCalendarDate,
  updateSelectedPeriod,
} from "~utils/calendar";

import { BottomSheet } from "../../baseComponents/BottomSheet";
import { Button } from "../../baseComponents/Button";
import { CalendarBody } from "./Body";
import styles from "./Calendar.module.css";
import { CalendarHeader } from "./Header";

const EMPTY_PERIOD: ISelectedPeriod = {
  fromDate: null,
  toDate: null,
  periodSelected: false,
};

const normalizeSelectedPeriod = (
  period: ISelectedPeriod = EMPTY_PERIOD,
): ISelectedPeriod => {
  const fromDate = normalizeCalendarDate(period.fromDate);
  const toDate = normalizeCalendarDate(period.toDate);

  return {
    ...period,
    fromDate,
    toDate,
    periodSelected: Boolean(fromDate && toDate),
  };
};

export interface ICalendarProps extends ILangProps {
  mode?: TCalendarMode;
  isMobile?: boolean;
  isOpen?: boolean;
  setIsOpen?: Dispatch<SetStateAction<boolean>>;
  title?: string;
  minDate?: Date | null;
  maxDate?: Date | null;
  maxPeriodMonths?: number | null;
  selectedDate?: Date | null;
  selectedPeriod?: ISelectedPeriod;
  defaultPeriodInterval?: TPeriodKeys;
  onDateChange?: (date: Date | null) => void;
  onPeriodChange?: (period: ISelectedPeriod) => void;
  onSave?: (value: Date | null | ISelectedPeriod) => void;
}

export const Calendar = ({
  mode = "period",
  isMobile = false,
  isOpen = true,
  setIsOpen,
  lang,
  title,
  minDate = null,
  maxDate = null,
  maxPeriodMonths = null,
  selectedDate,
  selectedPeriod,
  defaultPeriodInterval = PERIOD_KEYS.from,
  onDateChange,
  onPeriodChange,
  onSave,
}: ICalendarProps) => {
  const langDic = i18n.Calendar;
  const isPeriodMode = mode === "period";
  const normalizedMinDate = normalizeCalendarDate(minDate);
  const normalizedMaxDate = normalizeCalendarDate(maxDate);
  const normalizedSelectedDate = normalizeCalendarDate(selectedDate);
  const actualSelectedPeriod = normalizeSelectedPeriod(selectedPeriod);
  const [selectedPeriodInterval, setSelectedPeriodInterval] =
    useState<TPeriodKeys>(defaultPeriodInterval);

  const rangeStart = actualSelectedPeriod.fromDate ?? null;
  const rangeEnd = actualSelectedPeriod.toDate ?? null;

  let selectedCalendarDate = normalizedSelectedDate;

  if (isPeriodMode) {
    selectedCalendarDate =
      selectedPeriodInterval === PERIOD_KEYS.from ? rangeStart : rangeEnd;
  }

  const periodFallbackDate = isPeriodMode
    ? getCalendarPeriodFallbackVisibleDate({
        selectedPeriodInterval,
        rangeStart,
        minDate: normalizedMinDate,
        maxDate: normalizedMaxDate,
        maxPeriodMonths,
      })
    : new Date();
  const trackComputedPeriodEnd =
    selectedPeriodInterval === PERIOD_KEYS.to &&
    Boolean(rangeStart) &&
    Boolean(maxPeriodMonths && maxPeriodMonths > 0);
  const visibleDate = trackComputedPeriodEnd
    ? periodFallbackDate
    : (selectedCalendarDate ?? periodFallbackDate);

  const defaultModalTitle = isPeriodMode
    ? langDic.SelectPeriodTitle[lang]
    : langDic.SelectDateTitle[lang];
  const modalTitle = title ?? defaultModalTitle;

  const isDateOutOfBounds = (date: Date | null) =>
    isCalendarDateBefore(date, normalizedMinDate) ||
    isCalendarDateAfter(date, normalizedMaxDate);

  const isSaveDisabled = isPeriodMode
    ? !actualSelectedPeriod.periodSelected ||
      isDateOutOfBounds(rangeStart) ||
      isDateOutOfBounds(rangeEnd) ||
      !isCalendarPeriodWithinLimit(rangeStart, rangeEnd, maxPeriodMonths)
    : !normalizedSelectedDate || isDateOutOfBounds(normalizedSelectedDate);

  const handleDateChange = (date: Date) => {
    const nextDate =
      normalizedSelectedDate?.getTime() === date.getTime() ? null : date;

    onDateChange?.(nextDate);
  };

  const handlePeriodChange = (date: Date) => {
    const nextPeriod = updateSelectedPeriod(
      actualSelectedPeriod,
      selectedPeriodInterval,
      date,
    );

    onPeriodChange?.(nextPeriod);
  };

  const handleDayClick = (date: Date) => {
    if (isPeriodMode) {
      handlePeriodChange(date);
      return;
    }

    handleDateChange(date);
  };

  const handleSave = () => {
    onSave?.(isPeriodMode ? actualSelectedPeriod : normalizedSelectedDate);
  };

  const calendarContent = (
    <div className={styles.wrapper} data-testid="Calendar_WRAPPER">
      {isPeriodMode && (
        <CalendarHeader
          lang={lang}
          selectedPeriod={actualSelectedPeriod}
          selectedPeriodInterval={selectedPeriodInterval}
          setSelectedPeriodInterval={setSelectedPeriodInterval}
        />
      )}

      <CalendarBody
        lang={lang}
        month={visibleDate.getMonth()}
        year={visibleDate.getFullYear()}
        selectedDate={selectedCalendarDate}
        selectedPeriodInterval={selectedPeriodInterval}
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        minDate={normalizedMinDate}
        maxDate={normalizedMaxDate}
        maxPeriodMonths={maxPeriodMonths}
        onDayClick={handleDayClick}
      />
    </div>
  );

  if (isMobile) {
    return (
      <BottomSheet
        lang={lang}
        variant="small"
        title={modalTitle}
        setIsOpen={(nextIsOpen) => {
          setIsOpen?.(nextIsOpen);
        }}
      >
        {calendarContent}
        <div
          className={styles.mobileFooter}
          data-testid="Calendar_MOBILE_FOOTER"
        >
          <Button
            size="large"
            className={styles.mobileSaveButton}
            onClick={handleSave}
            disabled={isSaveDisabled}
            aria-label={langDic.SaveButton[lang]}
          >
            {langDic.SaveButton[lang]}
          </Button>
        </div>
      </BottomSheet>
    );
  }

  return (
    <Modal
      variant="small"
      setIsOpen={setIsOpen}
      isOpen={isOpen}
      lang={lang}
      header={{
        isClosable: true,
        title: modalTitle,
      }}
      footerButtons={[
        {
          text: langDic.SaveButton[lang],
          onClick: handleSave,
          isDisabled: isSaveDisabled,
        },
      ]}
    >
      {calendarContent}
    </Modal>
  );
};
