import { DownloadIcon } from "@egov3/graphics/General/Download";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { ImageOverlay } from "../../../baseComponents/ImageOverlay";
import { Modal } from "../../../baseComponents/Modal";
import { Typography } from "../../../baseComponents/Typography";
import styles from "./PersonalIDUpload.module.css";

export interface IUploadRequirements {
  modalTitle: string;
  title: string;
  items: string[];
  imageSrc: string;
}

interface IRequirementsModalProps extends ILangProps {
  requirements: IUploadRequirements;
  buttonLabel: string;
  onClose: () => void;
  onConfirm: () => void;
}

const downloadAsPng = (imageSrc: string) => {
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    context.drawImage(image, 0, 0);
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = imageSrc.replace(/^.*\//, "").replace(/\.\w+$/, ".png");
    link.click();
  };
  image.src = imageSrc;
};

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
      <ImageOverlay
        src={requirements.imageSrc}
        alt={requirements.modalTitle}
        className={styles.requirementsImage}
        button={{
          icon: (
            <DownloadIcon
              width="20"
              height="20"
              fill="var(--icon-white-nonconvert)"
            />
          ),
          ariaLabel: i18n.PersonalIDUpload.downloadImage[lang],
          onClick: () => {
            downloadAsPng(requirements.imageSrc);
          },
        }}
      />
      <Typography
        tag="p"
        fontClass="body1Medium"
        data-testid="RequirementsModal_CAPTION"
      >
        {requirements.title}
      </Typography>
      {requirements.items.length > 0 && (
        <ul
          className={styles.requirementsList}
          data-testid="RequirementsModal_CONTENT"
        >
          {requirements.items.map((item) => (
            <li key={item} data-testid="RequirementsModal_LIST_ITEM">
              <Typography
                tag="span"
                fontClass="body2Regular"
                data-testid="RequirementsModal_LIST_ITEM_TEXT"
              >
                {item}
              </Typography>
            </li>
          ))}
        </ul>
      )}
    </div>
  </Modal>
);
