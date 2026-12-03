import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Button } from "../../../../baseComponents/Button";
import { Typography } from "../../../../baseComponents/Typography";
import styles from "./EDSRegisterPhoneHint.module.css";

const langDic = i18n.EDSRegisterPhoneHint;

export interface IEDSRegisterPhoneHintProps extends ILangProps {
  onRegisterClick: () => void;
}

export const EDSRegisterPhoneHint = ({
  lang,
  onRegisterClick,
}: IEDSRegisterPhoneHintProps) => (
  <div className={styles.wrapper} data-testid="EDSRegisterPhoneHint_WRAPPER">
    <Typography
      tag="p"
      fontClass="caption1Regular"
      className={styles.hint}
      data-testid="EDSRegisterPhoneHint_TEXT"
    >
      {langDic.hint[lang]}
    </Typography>
    <Button
      variant="tinted"
      size="medium"
      className={styles.button}
      aria-label={langDic.registerButton[lang]}
      data-testid="EDSRegisterPhoneHint_BTN"
      onClick={onRegisterClick}
    >
      {langDic.registerButton[lang]}
    </Button>
  </div>
);
