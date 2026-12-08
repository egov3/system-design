import { EgovInfoIcon } from "@egov3/graphics/Illustrations/EgovInfoIcon";
import { useState } from "react";

import type { ILangProps } from "~interfaces/common";

import { joinClasses } from "~utils/joinClasses";

import { BottomSheet } from "../../../baseComponents/BottomSheet";
import { Button } from "../../../baseComponents/Button";
import { EmptyState } from "../../../baseComponents/EmptyState";
import { Title } from "../../../baseComponents/Title";
import { Typography } from "../../../baseComponents/Typography";
import { ScreenMessage } from "../../ScreenMessage";
import styles from "./AddChild.module.css";

export interface IAddChildConfirmTexts {
  title: string;
  description: string;
  confirmText: string;
  cancelText: string;
}

export interface IAddChildProps extends ILangProps {
  isChildListEmpty: boolean;
  description: string;
  buttonText: string;
  confirm: IAddChildConfirmTexts;
  onConfirm: () => void;
  isMobile?: boolean;
  className?: string;
}

export const AddChild = ({
  lang,
  isChildListEmpty,
  description,
  buttonText,
  confirm,
  onConfirm,
  isMobile = false,
  className,
}: IAddChildProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const handleConfirm = () => {
    onConfirm();
    closeModal();
  };

  return (
    <>
      {isChildListEmpty ? (
        <EmptyState
          description={description}
          buttonText={buttonText}
          onButtonClick={openModal}
          isMobile={isMobile}
          className={className}
        />
      ) : (
        <div
          className={joinClasses(
            styles.wrapper,
            isMobile && styles.mobileWrapper,
            className,
          )}
          data-testid="AddChild_WRAPPER"
        >
          <Typography
            tag="span"
            fontClass={isMobile ? "caption1Regular" : "body2Regular"}
            className={styles.description}
            data-testid="AddChild_DESCRIPTION"
          >
            {description}
          </Typography>
          <Button
            aria-label={buttonText}
            size="medium"
            variant="tinted"
            className={styles.addChildBtn}
            data-testid="AddChild_BUTTON"
            onClick={openModal}
          >
            {buttonText}
          </Button>
        </div>
      )}
      {isModalOpen && !isMobile && (
        <ScreenMessage
          lang={lang}
          isOpen={isModalOpen}
          onClose={closeModal}
          illustration={
            <EgovInfoIcon aria-hidden={true} data-testid="AddChild_INFO_ICON" />
          }
          title={confirm.title}
          subtext={confirm.description}
          footerButtons={[
            {
              text: confirm.confirmText,
              onClick: handleConfirm,
              dataTestid: "AddChild_CONFIRM_BTN",
            },
            {
              text: confirm.cancelText,
              onClick: closeModal,
              variant: "secondary",
              dataTestid: "AddChild_CANCEL_BTN",
            },
          ]}
        />
      )}
      {isModalOpen && isMobile && (
        <BottomSheet
          classNames={{ title: styles.mobileSheetTitle }}
          setIsOpen={setIsModalOpen}
          title={confirm.title}
          variant="small"
        >
          <div className={styles.sheetBody} data-testid="AddChild_SHEET_BODY">
            <div
              className={styles.sheetIcon}
              aria-hidden={true}
              data-testid="AddChild_INFO_ICON_WRAPPER"
            >
              <EgovInfoIcon
                aria-hidden={true}
                data-testid="AddChild_INFO_ICON"
              />
            </div>
            <Title
              isCentered={true}
              title={confirm.title}
              size="medium"
              subtext={confirm.description}
            />
            <div
              className={styles.sheetActions}
              data-testid="AddChild_ACTION_BUTTONS"
            >
              <Button
                aria-label={confirm.confirmText}
                size="large"
                data-testid="AddChild_CONFIRM_BTN"
                onClick={handleConfirm}
              >
                {confirm.confirmText}
              </Button>
              <Button
                aria-label={confirm.cancelText}
                size="large"
                variant="secondary"
                data-testid="AddChild_CANCEL_BTN"
                onClick={closeModal}
              >
                {confirm.cancelText}
              </Button>
            </div>
          </div>
        </BottomSheet>
      )}
    </>
  );
};
