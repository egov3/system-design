import { DigitalIdIcon } from "@egov3/graphics/General/DigitalId";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Button } from "../../../baseComponents/Button";
import { StepMessage } from "../../../baseComponents/StepMessage";
import { Typography } from "../../../baseComponents/Typography";
import styles from "./DigitalIdStep.module.css";

export interface IDigitalIdStepProps extends ILangProps {
  descriptions?: string[];
  onClick: () => void;
  isMobile?: boolean;
}

const langDic = i18n.DigitalIdStep;

export const DigitalIdStep = ({
  lang,
  descriptions,
  onClick,
  isMobile,
}: IDigitalIdStepProps) => {
  const paragraphs = descriptions?.length
    ? descriptions
    : [langDic.description[lang]];

  return (
    <StepMessage
      dataTestid="DigitalIdStep_WRAPPER"
      isMobile={isMobile}
      illustration={
        <div className={styles.iconWrapper} data-testid="DigitalIdStep_ICON">
          <DigitalIdIcon
            width={32}
            height={32}
            fill="var(--icon-accent-color)"
            aria-hidden={true}
          />
        </div>
      }
      button={
        <Button
          variant="tinted"
          size="medium"
          aria-label={langDic.buttonLabel[lang]}
          data-testid="DigitalIdStep_BUTTON"
          onClick={onClick}
        >
          {langDic.buttonLabel[lang]}
        </Button>
      }
    >
      <div
        className={styles.descriptions}
        data-testid="DigitalIdStep_DESCRIPTIONS"
      >
        {paragraphs.map((paragraph) => (
          <Typography
            key={paragraph}
            tag="p"
            fontClass="body2Regular"
            className={styles.description}
            data-testid="DigitalIdStep_DESCRIPTION"
          >
            {paragraph}
          </Typography>
        ))}
      </div>
    </StepMessage>
  );
};
