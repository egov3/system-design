import { EgovInfoIcon } from "@egov3/graphics/Illustrations/EgovInfoIcon";
import { useState } from "react";

import type { ILangProps } from "~interfaces/common";

import { Button } from "../../../baseComponents/Button";
import { EmptyState } from "../../../baseComponents/EmptyState";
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
}

export const AddChild = ({
  lang,
  isChildListEmpty,
  description,
  buttonText,
  confirm,
  onConfirm,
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
        />
      ) : (
        <div className={styles.wrapper} data-testid="AddChild_WRAPPER">
          <Typography
            tag="span"
            fontClass="body2Regular"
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
      {isModalOpen && (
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
    </>
  );
};
