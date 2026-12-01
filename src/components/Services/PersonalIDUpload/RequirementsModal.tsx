import type { ILangProps } from "~interfaces/common";

import { Modal } from "../../../baseComponents/Modal";
import { Typography } from "../../../baseComponents/Typography";
import styles from "./PersonalIDUpload.module.css";

export interface IUploadRequirements {
  modalTitle: string;
  title: string;
}

interface IRequirementsModalProps extends ILangProps {
  requirements: IUploadRequirements;
  buttonLabel: string;
  onClose: () => void;
  onConfirm: () => void;
}

export const RequirementsModal = ({
  lang,
  requirements,
  buttonLabel,
  onClose,
  onConfirm,
}: IRequirementsModalProps) => (
  <Modal
    isOpen={true}
    setIsOpen={onClose}
    header={{
      title: requirements.modalTitle,
      isClosable: true,
    }}
    lang={lang}
    variant="medium"
    isContentScroll={true}
    footerButtons={[
      {
        text: buttonLabel,
        onClick: onConfirm,
        variant: "default",
        dataTestid: "RequirementsModal_NEXT_BUTTON",
      },
    ]}
  >
    <div
      className={styles.requirementsWrapper}
      data-testid="RequirementsModal_WRAPPER"
    >
      <Typography
        tag="p"
        fontClass="body1Medium"
        data-testid="RequirementsModal_CAPTION"
      >
        {requirements.title}
      </Typography>
    </div>
  </Modal>
);
