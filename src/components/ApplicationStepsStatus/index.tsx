import { Button } from "@egov3/system-design/baseComponents/Button";
import { Typography } from "@egov3/system-design/baseComponents/Typography";

import { StatusStepper } from "~baseComponents";
import { IStatusStepItem } from "~interfaces/StatusStepper";

import styles from "./ApplicationStepsStatus.module.css";

interface IApplicationStepsStatusProps {
  handleUpdateOrDownload: () => void;
  isWithButton: boolean;
  statusStepItem: IStatusStepItem[];
  title: string;
  titleBtn: string;
  isSmallVariant: boolean;
}

export const ApplicationStepsStatus = ({
  handleUpdateOrDownload,
  isWithButton,
  statusStepItem,
  title,
  titleBtn,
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
        isSmallVariant ? styles.presaleStatusWrapper : styles.statusStepWrapper
      }
      data-testid="StepsComponent_PRESALE_WRAPPER"
    >
      <StatusStepper steps={statusStepItem} isSmall={isSmallVariant} />
    </div>
    {isWithButton && (
      <Button
        className={styles.updAndDownloadBtn}
        size="large"
        onClick={handleUpdateOrDownload}
        data-testid="RequestStatusBtn_UPDATE"
      >
        {titleBtn}
      </Button>
    )}
  </div>
);
