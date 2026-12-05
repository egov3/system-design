import { RegistrationErrorIllustration } from "@egov3/graphics/Illustrations/RegistrationError";
import { RegistrationSuccessIllustration } from "@egov3/graphics/Illustrations/RegistrationSuccess";

import { Button } from "../../../baseComponents/Button";
import { ProgressBar } from "../../../baseComponents/ProgressBar";
import { StepMessage } from "../../../baseComponents/StepMessage";
import { Title } from "../../../baseComponents/Title";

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
          aria-label={action.label}
          onClick={action.onClick}
          data-testid="CheckStatus_ACTION"
        >
          {action.label}
        </Button>
      )
    }
  >
    <Title
      isCentered={true}
      size="medium"
      title={title}
      subtext={description}
    />
  </StepMessage>
);
