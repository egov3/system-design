import { RegistrationErrorIllustration } from "@egov3/graphics/Illustrations/RegistrationError";
import { RegistrationSuccessIllustration } from "@egov3/graphics/Illustrations/RegistrationSuccess";

import { Button } from "../../../baseComponents/Button";
import { ProgressBar } from "../../../baseComponents/ProgressBar";
import { StepMessage } from "../../../baseComponents/StepMessage";
import { Typography } from "../../../baseComponents/Typography";
import styles from "./CheckStatus.module.css";

export type TCheckStatus = "loading" | "success" | "error";

export interface ICheckStatusAction {
  label: string;
  onClick: () => void;
}

export interface ICheckStatusProps {
  status: TCheckStatus;
  title: string;
  description: string;
  progress?: number;
  action?: ICheckStatusAction;
}

const resultIllustrations = {
  success: (
    <RegistrationSuccessIllustration data-testid="CheckStatus_SUCCESS_ICON" />
  ),
  error: <RegistrationErrorIllustration data-testid="CheckStatus_ERROR_ICON" />,
};

export const CheckStatus = ({
  status,
  title,
  description,
  progress,
  action,
}: ICheckStatusProps) => (
  <StepMessage
    dataTestid="CheckStatus_WRAPPER"
    illustration={
      status === "loading" ? (
        <ProgressBar progress={progress} />
      ) : (
        resultIllustrations[status]
      )
    }
    button={
      action && (
        <Button
          variant="tinted"
          size="medium"
          onClick={action.onClick}
          data-testid="CheckStatus_ACTION"
        >
          {action.label}
        </Button>
      )
    }
  >
    <div className={styles.textWrapper} data-testid="CheckStatus_TEXT_WRAPPER">
      <Typography tag="h3" fontClass="heading3" data-testid="CheckStatus_TITLE">
        {title}
      </Typography>
      <Typography
        tag="p"
        fontClass="body2Regular"
        className={styles.description}
        data-testid="CheckStatus_DESCRIPTION"
      >
        {description}
      </Typography>
    </div>
  </StepMessage>
);
