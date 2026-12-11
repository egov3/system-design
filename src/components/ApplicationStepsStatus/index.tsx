import { Button } from "@egov3/system-design/baseComponents/Button";
import { Typography } from "@egov3/system-design/baseComponents/Typography";

import { StatusStepper } from "~baseComponents";
import { IStatusStepItem } from "~interfaces/StatusStepper";

import styles from "./ApplicationStepsStatus.module.css";

interface IStepStatusBtnItem {
  isDisabled: boolean;
  titleBtn: string;
  ariaTitleBtn: string;
  onClick: () => void;
}
interface IApplicationStepsStatusProps {
  buttonConfig?: IStepStatusBtnItem;
  statusStepItem: IStatusStepItem[];
  title: string;
  isSmallVariant: boolean;
}

export const ApplicationStepsStatus = ({
  buttonConfig,
  statusStepItem,
  title,
  isSmallVariant,
}: Readonly<IApplicationStepsStatusProps>): React.ReactNode => (
  <div
    className={styles.statusWrapper}
    data-testid="ApplicationStepsStatus_WRAPPER"
  >
    <Typography
      tag="span"
      fontClass="body1Medium"
      className={styles.serviceStatusLabel}
      data-testid="ApplicationStepsStatus_STATUS_LABEL"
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
      <Button
        aria-label={buttonConfig.ariaTitleBtn}
        className={styles.updAndDownloadBtn}
        size="large"
        onClick={buttonConfig.onClick}
        disabled={buttonConfig.isDisabled}
        data-testid="ApplicationStepsStatusBtn_UPDATE"
      >
        {buttonConfig.titleBtn}
      </Button>
    )}
  </div>
);
