import { RegistrationSuccessIllustration } from "@egov3/graphics/Illustrations/RegistrationSuccess";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Title } from "../../baseComponents/Title";
import styles from "./PaymentCheckSuccess.module.css";

export const PaymentCheckSuccess = ({ lang }: ILangProps) => (
  <div className={styles.wrapper} data-testid="PaymentCheckSuccess_WRAPPER">
    <RegistrationSuccessIllustration data-testid="PaymentCheckSuccess_ICON" />
    <Title
      isCentered={true}
      size="medium"
      title={i18n.PaymentCheckSuccess.Title[lang]}
      subtext={i18n.PaymentCheckSuccess.Subtext[lang]}
    />
  </div>
);
