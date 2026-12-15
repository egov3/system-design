import type { IStatusStepsBlockProps } from "~interfaces/StatusStepsBlock";

import { joinClasses } from "~utils/joinClasses";

import { Button } from "../../baseComponents/Button";
import { StatusStepper } from "../../baseComponents/StatusStepper";
import { Typography } from "../../baseComponents/Typography";
import styles from "./StatusStepsBlock.module.css";

export const StatusStepsBlock = ({
  button,
  steps,
  title,
  variant,
  "aria-label": ariaLabel,
}: IStatusStepsBlockProps) => {
  const isMobile = variant === "smallMobile";
  const isSmall = variant === "small" || isMobile;
  const isMobileStyle = isMobile ? styles.mobileStatusWrapper : undefined;
  const wrapperStyles = isSmall ? isMobileStyle : styles.statusWrapper;
  const statusStepBtn = (
    <div
      data-testid="StatusStepsBlock_BUTTON_WRAPPER"
      className={joinClasses(
        styles.orderServiceBtnWrapper,
        isMobile && styles.isMobileBtn,
      )}
    >
      <Button
        aria-label={button?.ariaLabel}
        size="large"
        onClick={button?.onClick}
        disabled={button?.disabled}
        data-testid="StatusStepsBlock_BUTTON"
      >
        {button?.label}
      </Button>
    </div>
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
      {isSmall && button && statusStepBtn}
    </>
  );
};
