import type React from "react";

import { AttachFileAddIcon } from "@egov3/graphics/Additional/AttachFileAdd";
import { useEffect, useRef, useState } from "react";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Button } from "../../../baseComponents/Button";
import { Typography } from "../../../baseComponents/Typography";
import styles from "./PersonalIDUpload.module.css";
import { PhotoCutterModal } from "./PhotoCutterModal";
import {
  type IUploadRequirements,
  RequirementsModal,
} from "./RequirementsModal";

export interface IImageUploadSlotConfig {
  buttonLabel: string;
  image: string;
  error?: string;
  ratio: number;
  requirements: IUploadRequirements;
  onFileSelect: (file: File) => boolean;
  onChange: (image: string) => void;
}

interface IImageUploadSlotProps extends ILangProps {
  slot: IImageUploadSlotConfig;
  accept: string;
  fileRequirements: string;
  isRequirementsOpen: boolean;
  setIsRequirementsOpen: (isOpen: boolean) => void;
}

export const ImageUploadSlot = ({
  lang,
  slot,
  accept,
  fileRequirements,
  isRequirementsOpen,
  setIsRequirementsOpen,
}: IImageUploadSlotProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const sourceRef = useRef("");
  const [source, setSource] = useState("");
  const [shouldOpenPicker, setShouldOpenPicker] = useState(false);
  const langDic = i18n.PersonalIDUpload;

  const replaceSource = (url: string) => {
    if (sourceRef.current) URL.revokeObjectURL(sourceRef.current);
    sourceRef.current = url;
    setSource(url);
  };

  useEffect(
    () => () => {
      if (sourceRef.current) URL.revokeObjectURL(sourceRef.current);
    },
    [],
  );

  const closeRequirements = () => {
    setIsRequirementsOpen(false);
    setShouldOpenPicker(false);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !slot.onFileSelect(file)) return;
    replaceSource(URL.createObjectURL(file));
  };

  return (
    <div className={styles.uploadField} data-testid="ImageUploadSlot_WRAPPER">
      <input
        type="file"
        ref={inputRef}
        className={styles.fileInput}
        accept={accept}
        data-testid="ImageUploadSlot_INPUT"
        onChange={handleFileChange}
      />
      <Button
        variant="tinted"
        size="medium"
        className={styles.uploadButton}
        data-testid="ImageUploadSlot_BUTTON"
        onClick={() => {
          setShouldOpenPicker(true);
          setIsRequirementsOpen(true);
        }}
      >
        <AttachFileAddIcon
          height={20}
          width={20}
          fill="var(--icon-accent-color)"
          aria-hidden={true}
        />
        <Typography
          data-testid="ImageUploadSlot_BUTTON_TEXT"
          tag="span"
          fontClass="body2Medium"
        >
          {slot.buttonLabel}
        </Typography>
      </Button>
      {isRequirementsOpen && (
        <RequirementsModal
          lang={lang}
          requirements={slot.requirements}
          buttonLabel={
            shouldOpenPicker
              ? langDic.confirmAndContinue[lang]
              : langDic.confirm[lang]
          }
          onClose={closeRequirements}
          onConfirm={() => {
            closeRequirements();
            if (shouldOpenPicker) inputRef.current?.click();
          }}
        />
      )}
      {!!source && (
        <PhotoCutterModal
          lang={lang}
          src={source}
          ratio={slot.ratio}
          fileRequirements={fileRequirements}
          onClose={() => {
            replaceSource("");
          }}
          onConfirm={(croppedImage) => {
            slot.onChange(croppedImage);
            replaceSource("");
          }}
        />
      )}
    </div>
  );
};
