import { Button } from "@egov3/system-design/baseComponents/Button";
import { Typography } from "@egov3/system-design/baseComponents/Typography";

import { StatusStepper } from "~baseComponents";
import { IStatusStepItem } from "~interfaces/StatusStepper";

import styles from "./StatusStepsBlock.module.css";

interface IButtonConfigItem {
  isDisabled: boolean;
  titleBtn: string;
  ariaTitleBtn: string;
  onClick: () => void;
}
interface IStatusStepsBlockProps {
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
  const buttonBlock = buttonConfig && (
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
            isSmallVariant
              ? styles.isSmallStatusWrapper
              : styles.statusStepWrapper
          }
          data-testid="StatusStepper_WRAPPER"
        >
          <StatusStepper steps={statusStepItem} isSmall={isSmallVariant} />
        </div>
        {!isSmallVariant && buttonBlock}
      </div>
      {isSmallVariant && (
        <div
          data-testid="StatusStepperButton_WRAPPER"
          className={styles.orderServiceBtnWrapper}
        >
          {buttonBlock}
        </div>
      )}
    </>
  );
};
