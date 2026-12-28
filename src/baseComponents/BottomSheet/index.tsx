// src/baseComponents/BottomSheet/index.tsx
import type { Dispatch } from "react";

import { CloseIcon } from "@egov3/graphics/General/Close";
import { useId } from "react";
import { createPortal } from "react-dom";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";
import { useDragToClose } from "~customHooks/useDragToClose";
import { joinClasses } from "~utils/joinClasses";

import { Button } from "../Button";
import type { IFooterButtonsItem } from "../Modal";
import { Overlay } from "../Overlay";
import { Typography } from "../Typography";
import styles from "./BottomSheet.module.css";

export interface IBottomSheetProps extends Partial<ILangProps> {
  children: React.ReactNode;
  title: string;
  setIsOpen: Dispatch<React.SetStateAction<boolean>>;
  variant: "large" | "small";
  classNames?: {
    title?: string;
  };
  footerButtons?: IFooterButtonsItem[];
  isInPortal?: boolean;
}

const EMPTY_FOOTER_BUTTONS: IFooterButtonsItem[] = [];

export const BottomSheet = ({
  children,
  title,
  setIsOpen,
  variant,
  classNames,
  footerButtons = EMPTY_FOOTER_BUTTONS,
  isInPortal = false,
  lang,
}: IBottomSheetProps): React.ReactNode => {
  const titleId = useId();
  const { grabberProps, sheetRef } = useDragToClose(setIsOpen);
  const hasFooter = footerButtons.length > 0;

  const sheet = (
    <Overlay>
      <dialog
        open
        aria-modal={true}
        aria-labelledby={titleId}
        className={joinClasses(styles.contentWrap, styles[`${variant}Variant`])}
        data-testid="BottomSheet_WRAPPER"
        ref={sheetRef}
      >
        <div
          className={styles.grabber}
          data-testid="BottomSheet_GRABBER"
          {...grabberProps}
        />
        <div className={styles.contentHeader} data-testid="BottomSheet_HEADER">
          <Typography
            className={joinClasses(styles.posLeft, classNames?.title)}
            data-testid="BottomSheet_TITLE"
            fontClass="subtitles2"
            id={titleId}
            tag="h3"
          >
            {title}
          </Typography>
          <button
            aria-label={lang && i18n.Common.CloseBtn[lang]}
            className={styles.posRight}
            data-testid="BottomSheetHeaderBtn_CLOSE"
            onClick={() => {
              setIsOpen(false);
            }}
            type="button"
          >
            <CloseIcon
              data-testid="BottomSheetClose_ICON"
              height={24}
              width={24}
            />
          </button>
        </div>

        <div
          className={joinClasses(
            styles.contentBody,
            hasFooter && styles.contentBodyWithFooter,
          )}
          data-testid="BottomSheet_BODY"
        >
          {children}
        </div>
        {hasFooter && (
          <div className={styles.footer} data-testid="BottomSheet_FOOTER">
            {footerButtons.map((item) => (
              <Button
                aria-label={item.text}
                data-testid={item.dataTestid}
                disabled={item.isDisabled}
                onClick={item.onClick}
                key={item.text}
                size="large"
                variant={item.variant}
              >
                {item.text}
              </Button>
            ))}
          </div>
        )}
      </dialog>
    </Overlay>
  );

  return isInPortal ? createPortal(sheet, document.body) : sheet;
};
