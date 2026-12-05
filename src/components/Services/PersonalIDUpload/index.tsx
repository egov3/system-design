import { useState } from "react";

import type { ILangProps } from "~interfaces/common";

import { TextWithAction } from "../../../baseComponents/TextWithAction";
import { Typography } from "../../../baseComponents/Typography";
import { PersonalIDTemplate } from "../PersonalIDTemplate";
import {
  type IImageUploadSlotConfig,
  ImageUploadSlot,
} from "./ImageUploadSlot";
import styles from "./PersonalIDUpload.module.css";

export type { IImageUploadSlotConfig } from "./ImageUploadSlot";
export type { IUploadRequirements } from "./RequirementsModal";

export interface IPersonalIDUploadProps extends ILangProps {
  photo: IImageUploadSlotConfig;
  signature: IImageUploadSlotConfig;
  accept: string;
  fileRequirements: string;
  reviewRequirements: string;
}

export const PersonalIDUpload = ({
  lang,
  photo,
  signature,
  accept,
  fileRequirements,
  reviewRequirements,
}: IPersonalIDUploadProps) => {
  const [isPhotoReqOpen, setIsPhotoReqOpen] = useState(false);
  const [isSignatureReqOpen, setIsSignatureReqOpen] = useState(false);

  return (
    <div className={styles.wrapper} data-testid="PersonalIDUpload_WRAPPER">
      <div
        className={styles.cardWrapper}
        data-testid="PersonalIDUpload_CARD_WRAPPER"
      >
        <PersonalIDTemplate
          className={styles.idCard}
          userPhoto={photo.image}
          userSign={signature.image}
          isPhotoInvalid={!!photo.error}
          isSignInvalid={!!signature.error}
        />
        {(photo.error || signature.error) && (
          <div
            className={styles.uploadErrors}
            data-testid="PersonalIDUpload_ERROR_WRAPPER"
          >
            {photo.error && (
              <Typography
                tag="p"
                fontClass="caption1Regular"
                data-testid="PersonalIDUpload_PHOTO_ERROR"
              >
                {photo.error}
              </Typography>
            )}
            {signature.error && (
              <Typography
                tag="p"
                fontClass="caption1Regular"
                data-testid="PersonalIDUpload_SIGN_ERROR"
              >
                {signature.error}
              </Typography>
            )}
          </div>
        )}
      </div>
      <div
        className={styles.controls}
        data-testid="PersonalIDUpload_UPLOAD_WRAPPER"
      >
        <ImageUploadSlot
          lang={lang}
          slot={photo}
          accept={accept}
          fileRequirements={fileRequirements}
          isRequirementsOpen={isPhotoReqOpen}
          setIsRequirementsOpen={setIsPhotoReqOpen}
        />
        <ImageUploadSlot
          lang={lang}
          slot={signature}
          accept={accept}
          fileRequirements={fileRequirements}
          isRequirementsOpen={isSignatureReqOpen}
          setIsRequirementsOpen={setIsSignatureReqOpen}
        />
      </div>
      <div
        className={styles.captions}
        data-testid="PersonalIDUpload_CAPTION_WRAPPER"
      >
        <Typography
          tag="span"
          fontClass="caption1Regular"
          data-testid="PersonalIDUpload_CAPTION"
        >
          {fileRequirements}
        </Typography>
        <TextWithAction
          textTemplate={reviewRequirements}
          fontClass="caption1Regular"
          actions={[
            () => {
              setIsPhotoReqOpen(true);
            },
            () => {
              setIsSignatureReqOpen(true);
            },
          ]}
        />
      </div>
    </div>
  );
};
