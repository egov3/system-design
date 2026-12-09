import type { JSX } from "react";

import type { ILangGeneric, ILangProps } from "~interfaces/common";

import { joinClasses } from "~utils/joinClasses";

import { Button } from "../../../baseComponents/Button";
import { Instructions } from "../../../baseComponents/Instructions";
import styles from "./IllustratedInstructions.module.css";

export interface IIllustratedInstructionsProps extends ILangProps {
  illustration: JSX.Element;
  instructions: ILangGeneric<string>[];
  buttonText: string;
  onButtonClick?: () => void;
  isButtonDisabled?: boolean;
  buttonClassName?: string;
  isAlignedCenter?: boolean;
}

export const IllustratedInstructions = ({
  illustration,
  instructions,
  buttonText,
  onButtonClick,
  isButtonDisabled = false,
  buttonClassName,
  isAlignedCenter = false,
  lang,
}: IIllustratedInstructionsProps) => (
  <div
    className={joinClasses(
      styles.wrapper,
      isAlignedCenter && styles.centerAlign,
    )}
    data-testid="IllustratedInstructions_WRAPPER"
  >
    {illustration}
    <div
      className={styles.content}
      data-testid="IllustratedInstructions_CONTENT"
    >
      <Instructions
        instructions={instructions}
        lang={lang}
        className={styles.list}
      />
      <Button
        type="button"
        variant="default"
        size="medium"
        className={buttonClassName}
        disabled={isButtonDisabled}
        onClick={onButtonClick}
        aria-label={buttonText}
        data-testid="IllustratedInstructions_BUTTON"
      >
        {buttonText}
      </Button>
    </div>
  </div>
);
