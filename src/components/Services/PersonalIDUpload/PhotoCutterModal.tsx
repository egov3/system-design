import { useRef } from "react";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Modal } from "../../../baseComponents/Modal";
import { PhotoCutter } from "../../../baseComponents/PhotoCutter";
import { Typography } from "../../../baseComponents/Typography";
import styles from "./PersonalIDUpload.module.css";

interface IPhotoCutterModalProps extends ILangProps {
  src: string;
  ratio: number;
  fileRequirements: string;
  onClose: () => void;
  onConfirm: (croppedImage: string) => void;
}

export const PhotoCutterModal = ({
  lang,
  src,
  ratio,
  fileRequirements,
  onClose,
  onConfirm,
}: IPhotoCutterModalProps) => {
  const croppedImageRef = useRef("");
  const langDic = i18n.PersonalIDUpload;

  return (
    <Modal
      isOpen={true}
      setIsOpen={onClose}
      header={{
        title: langDic.cutterTitle[lang],
        isClosable: true,
      }}
      lang={lang}
      variant="medium"
      isContentScroll={true}
      footerButtons={[
        {
          text: i18n.Common.NextStep[lang],
          onClick: () => {
            onConfirm(croppedImageRef.current);
          },
          variant: "default",
          dataTestid: "PhotoCutterModal_NEXT_BUTTON",
        },
      ]}
    >
      <div
        className={styles.cutterWrapper}
        data-testid="PhotoCutterModal_WRAPPER"
      >
        <PhotoCutter
          src={src}
          ratio={ratio}
          onCropChange={(croppedImage) => {
            croppedImageRef.current = croppedImage;
          }}
        />
        <Typography
          tag="p"
          fontClass="body2Regular"
          data-testid="PhotoCutterModal_HINT"
        >
          {`${langDic.cutterHint[lang]} ${fileRequirements}`}
        </Typography>
      </div>
    </Modal>
  );
};
