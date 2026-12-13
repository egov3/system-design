import { Button } from "@egov3/system-design/baseComponents/Button";
import { Typography } from "@egov3/system-design/baseComponents/Typography";

import { StatusStepper } from "~baseComponents";
import { IStatusStepItem } from "~interfaces/StatusStepper";
import { joinClasses } from "~utils/joinClasses";

import styles from "./StatusStepsBlock.module.css";

interface IButtonConfigItem {
  isDisabled: boolean;
  titleBtn: string;
  ariaTitleBtn: string;
  onClick: () => void;
}
interface IStatusStepsBlockProps {
  buttonConfig?: IButtonConfigItem;
  statusStepItem: IStatusStepItem[];
  title: string;
  isSmallVariant?: boolean;
  className?: string;
}

export const StatusStepsBlock = ({
  buttonConfig,
  statusStepItem,
  title,
  isSmallVariant,
  className,
}: IStatusStepsBlockProps) => (
  <div
    className={joinClasses(styles.statusWrapper, className)}
    data-testid="StatusStepsBlock_WRAPPER"
  >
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
        isSmallVariant ? styles.isSmallStatusWrapper : styles.statusStepWrapper
      }
      data-testid="StatusStepper_WRAPPER"
    >
      <StatusStepper steps={statusStepItem} isSmall={isSmallVariant} />
    </div>
    {buttonConfig && (
      <div
        data-testid="StatusStepperButton_WRAPPER"
        className={isSmallVariant && styles.isMobileBtn}
      >
        <Button
          aria-label={buttonConfig.ariaTitleBtn}
          className={!isSmallVariant && styles.buttonConfig}
          size="large"
          onClick={buttonConfig.onClick}
          disabled={buttonConfig.isDisabled}
          data-testid="StatusStepsBlock_BUTTON"
        >
          {buttonConfig.titleBtn}
        </Button>
      </div>
    )}
  </div>
);
