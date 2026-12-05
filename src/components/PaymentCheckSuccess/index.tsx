import { RegistrationSuccessIllustration } from "@egov3/graphics/Illustrations/RegistrationSuccess";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { StepMessage } from "../../baseComponents/StepMessage";
import { Title } from "../../baseComponents/Title";

export const PaymentCheckSuccess = ({ lang }: ILangProps) => (
  <StepMessage
    dataTestid="PaymentCheckSuccess_WRAPPER"
    illustration={
      <RegistrationSuccessIllustration data-testid="PaymentCheckSuccess_ICON" />
    }
  >
    <Title
      isCentered={true}
      size="medium"
      title={i18n.PaymentCheckSuccess.Title[lang]}
      subtext={i18n.PaymentCheckSuccess.Subtext[lang]}
    />
  </StepMessage>
);
