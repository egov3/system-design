import type { ReactNode } from "react";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Button } from "../../../baseComponents/Button";
import { Typography } from "../../../baseComponents/Typography";
import { SectionTitle } from "../SectionTitle";
import styles from "./PreviewSection.module.css";

export interface IPreviewSectionProps extends ILangProps {
  label: string;
  onEdit?: () => void;
  children: ReactNode;
}

const langDic = i18n.PreviewSection;

export const PreviewSection = ({
  lang,
  label,
  onEdit,
  children,
}: IPreviewSectionProps) => (
  <section className={styles.section} data-testid="PreviewSection_WRAPPER">
    <SectionTitle label={label} />
    {children}
    {onEdit && (
      <div className={styles.edit} data-testid="PreviewSection_EDIT">
        <Typography
          tag="p"
          fontClass="caption1Regular"
          className={styles.editHint}
          data-testid="PreviewSection_EDIT_HINT"
        >
          {langDic.editHint[lang]}
        </Typography>
        <Button
          size="medium"
          variant="tinted"
          onClick={onEdit}
          data-testid="PreviewSection_EDIT_BTN"
        >
          {langDic.editBtn[lang]}
        </Button>
      </div>
    )}
  </section>
);
