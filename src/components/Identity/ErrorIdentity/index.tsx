import { InternetNotAvailableIllustration } from "@egov3/graphics/Illustrations/InternetNotAvailable";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Button } from "../../../baseComponents/Button";
import { Typography } from "../../../baseComponents/Typography";
import styles from "./ErrorIdentity.module.css";

export interface IErrorIdentityProps extends ILangProps {
  message?: string;
  onReturn: () => void;
}

export const ErrorIdentity = ({
  lang,
  message,
  onReturn,
}: IErrorIdentityProps) => {
  const langDic = i18n.ErrorIdentity;

  return (
    <div data-testid="ErrorIdentity_WRAPPER" className={styles.wrapper}>
      <InternetNotAvailableIllustration />
      <div
        data-testid="ErrorIdentity_DESCRIPTION"
        className={styles.description}
      >
        <Typography
          tag="span"
          fontClass="heading3"
          data-testid="ErrorIdentity_TITLE"
          aria-label={langDic.ErrorTitleAttention[lang]}
        >
          {langDic.ErrorTitleAttention[lang]}
        </Typography>
        {message && (
          <Typography
            tag="span"
            fontClass="body2Regular"
            data-testid="ErrorIdentity_TEXT"
            aria-label={message}
          >
            {message}
          </Typography>
        )}
      </div>
      <Button
        data-testid="ErrorIdentityBtn_RETURN"
        className={styles.btnReturn}
        aria-label={langDic.ErrorBtnReturn[lang]}
        size="large"
        onClick={onReturn}
      >
        {langDic.ErrorBtnReturn[lang]}
      </Button>
    </div>
  );
};
