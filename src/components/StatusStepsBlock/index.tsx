import type { IStatusStepItem } from "~interfaces/StatusStepper";

import { Button } from "../../baseComponents/Button";
import { StatusStepper } from "../../baseComponents/StatusStepper";
import { Typography } from "../../baseComponents/Typography";
import styles from "./StatusStepsBlock.module.css";

export interface IStatusStepsBlockButton {
  label: string;
  ariaLabel?: string;
  disabled?: boolean;
  onClick: () => void;
}
export interface IStatusStepsBlockProps {
  steps: IStatusStepItem[];
  title: string;
  button?: IStatusStepsBlockButton;
  isSmall?: boolean;
  "aria-label"?: string;
}
export const StatusStepsBlock = ({
  button,
  steps,
  title,
  isSmall,
  "aria-label": ariaLabel,
}: IStatusStepsBlockProps) => {
  const wrapperStyles = isSmall ? undefined : styles.statusWrapper;
  const statusStepBtn = (
    <Button
      aria-label={button?.ariaLabel}
      className={!isSmall ? styles.buttonConfig : undefined}
      size="large"
      onClick={button?.onClick}
      disabled={button?.disabled}
      data-testid="StatusStepsBlock_BUTTON"
    >
      {button?.label}
    </Button>
  );
  return (
    <>
      <div className={wrapperStyles} data-testid="StatusStepsBlock_WRAPPER">
        <Typography
          tag="span"
          fontClass="body1Medium"
          className={styles.serviceStatusLabel}
          data-testid="StatusStepsBlock_STATUS_LABEL"
        >
          {title}
        </Typography>
        <div
          className={
            isSmall ? styles.isSmallStatusWrapper : styles.statusStepWrapper
          }
          data-testid="StatusStepsBlock_STEPPER"
        >
          <StatusStepper
            steps={steps}
            isSmall={isSmall}
            aria-label={ariaLabel}
          />
        </div>
        {!isSmall && button && statusStepBtn}
      </div>
      {isSmall && button && (
        <div
          data-testid="StatusStepsBlock_BUTTON_WRAPPER"
          className={styles.orderServiceBtnWrapper}
        >
          {statusStepBtn}
        </div>
      )}
    </>
  );
};
