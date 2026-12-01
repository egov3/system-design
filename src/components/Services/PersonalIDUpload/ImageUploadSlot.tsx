import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import styles from "./PersonalIDUpload.module.css";
import {
  type IUploadRequirements,
  RequirementsModal,
} from "./RequirementsModal";

export interface IImageUploadSlotConfig {
  image: string;
  error?: string;
  requirements: IUploadRequirements;
}

interface IImageUploadSlotProps extends ILangProps {
  slot: IImageUploadSlotConfig;
  isRequirementsOpen: boolean;
  setIsRequirementsOpen: (isOpen: boolean) => void;
}

export const ImageUploadSlot = ({
  lang,
  slot,
  isRequirementsOpen,
  setIsRequirementsOpen,
}: IImageUploadSlotProps) => {
  const langDic = i18n.PersonalIDUpload;

  const closeRequirements = () => {
    setIsRequirementsOpen(false);
  };

  return (
    <div className={styles.uploadField} data-testid="UploadButton_WRAPPER">
      {isRequirementsOpen && (
        <RequirementsModal
          lang={lang}
          requirements={slot.requirements}
          buttonLabel={langDic.confirm[lang]}
          onClose={closeRequirements}
          onConfirm={() => {
            closeRequirements();
          }}
        />
      )}
    </div>
  );
};
