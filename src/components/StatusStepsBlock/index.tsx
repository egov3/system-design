import type { IStatusStepItem } from "~interfaces/StatusStepper";

import { Button } from "../../baseComponents/Button";
import { StatusStepper } from "../../baseComponents/StatusStepper";
import { Typography } from "../../baseComponents/Typography";
import styles from "./StatusStepsBlock.module.css";

export interface IButtonConfigItem {
  isDisabled: boolean;
  titleBtn: string;
  ariaTitleBtn: string;
  onClick: () => void;
}
export interface IStatusStepsBlockProps {
  statusStepItem: IStatusStepItem[];
  title: string;
  buttonConfig?: IButtonConfigItem;
  isSmallVariant?: boolean;
}
export const StatusStepsBlock = ({
  buttonConfig,
  statusStepItem,
  title,
  isSmallVariant,
}: IStatusStepsBlockProps) => {
  const wrapperStyles = isSmallVariant ? undefined : styles.statusWrapper;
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
            isSmallVariant
              ? styles.isSmallStatusWrapper
              : styles.statusStepWrapper
          }
          data-testid="StatusStepsBlock_STEPPER"
        >
          <StatusStepper steps={statusStepItem} isSmall={isSmallVariant} />
        </div>
      </div>
      {isSmallVariant && buttonConfig && (
        <div
          data-testid="StatusStepsBlock_BUTTON_WRAPPER"
          className={styles.orderServiceBtnWrapper}
        >
          <Button
            aria-label={buttonConfig.ariaTitleBtn}
            className={!isSmallVariant ? styles.buttonConfig : undefined}
            size="large"
            onClick={buttonConfig.onClick}
            disabled={buttonConfig.isDisabled}
            data-testid="StatusStepsBlock_BUTTON"
          >
            {buttonConfig.titleBtn}
          </Button>
        </div>
      )}
    </>
  );
};
