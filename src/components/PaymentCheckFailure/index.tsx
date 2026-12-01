import { RegistrationErrorIllustration } from "@egov3/graphics/Illustrations/RegistrationError";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Button } from "../../baseComponents/Button";
import { Title } from "../../baseComponents/Title";
import styles from "./PaymentCheckFailure.module.css";

export interface IPaymentCheckFailureProps extends ILangProps {
  onButtonClick: () => void;
}

export const PaymentCheckFailure = ({
  lang,
  onButtonClick,
}: IPaymentCheckFailureProps) => (
  <div className={styles.wrapper} data-testid="PaymentCheckFailure_WRAPPER">
    <RegistrationErrorIllustration data-testid="PaymentCheckFailure_ICON" />
    <Title
      isCentered={true}
      size="medium"
      title={i18n.PaymentCheckFailure.Title[lang]}
      subtext={i18n.PaymentCheckFailure.Subtext[lang]}
    />
    <Button
      size="medium"
      variant="tinted"
      aria-label={i18n.PaymentCheckFailure.BackToPayment[lang]}
      onClick={onButtonClick}
      data-testid="PaymentCheckFailure_RETRY_BTN"
    >
      {i18n.PaymentCheckFailure.BackToPayment[lang]}
    </Button>
  </div>
);
