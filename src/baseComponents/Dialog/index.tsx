import type React from "react";

import { CloseIcon } from "@egov3/graphics/General/Close";
import { useId } from "react";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";
import { joinClasses } from "~utils/joinClasses";

import { Button } from "../Button";
import { Overlay } from "../Overlay";
import { Typography } from "../Typography";
import styles from "./Dialog.module.css";

export type TDialogSize = "S";

export interface IDialogHeader {
  title?: string;
  stepText?: string;
}

export interface IDialogProps extends ILangProps {
  onClose?: () => void;
  header?: IDialogHeader;
  size?: TDialogSize;
  isDividerTop?: boolean;
  isWithOverlay?: boolean;
  wrapperClassName?: string;
  className?: string;
}

const SIZE_CLASS: Record<TDialogSize, string> = {
  S: styles.sizeS,
};

const PlainWrapper = (
  props: React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLDivElement>,
    HTMLDivElement
  >,
) => <div {...props} />;

export const Dialog = ({
  lang,
  onClose,
  header,
  size = "S",
  isDividerTop = false,
  isWithOverlay = true,
  wrapperClassName,
  className,
}: IDialogProps) => {
  const titleId = useId();
  const Wrapper = isWithOverlay ? Overlay : PlainWrapper;

  return (
    <Wrapper className={wrapperClassName}>
      <dialog
        open
        aria-modal={isWithOverlay || undefined}
        aria-labelledby={header?.title ? titleId : undefined}
        data-testid="Dialog_WRAPPER"
        className={joinClasses(styles.dialog, SIZE_CLASS[size], className)}
      >
        {header && (
          <div
            data-testid="Dialog_HEADER"
            className={joinClasses(
              styles.header,
              isDividerTop && styles.headerDivider,
            )}
          >
            <div className={styles.headerText} data-testid="Dialog_HEADER_TEXT">
              {header.stepText && (
                <Typography
                  tag="span"
                  fontClass="caption1Regular"
                  className={styles.step}
                  data-testid="Dialog_STEP"
                >
                  {header.stepText}
                </Typography>
              )}
              {header.title && (
                <Typography
                  tag="h3"
                  fontClass="subtitles2"
                  id={titleId}
                  className={styles.title}
                  data-testid="Dialog_TITLE"
                >
                  {header.title}
                </Typography>
              )}
            </div>
            {onClose && (
              <Button
                size="medium"
                isIcon
                variant="text"
                aria-label={i18n.Common.CloseBtn[lang]}
                data-testid="DialogHeaderBtn_CLOSE"
                onClick={onClose}
              >
                <CloseIcon data-testid="DialogClose_ICON" />
              </Button>
            )}
          </div>
        )}
      </dialog>
    </Wrapper>
  );
};
