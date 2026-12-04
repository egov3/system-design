import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Button } from "../../../../baseComponents/Button";
import type { IPrecheckListItem } from "../../PrecheckList";
import { PrecheckList } from "../../PrecheckList";
import { StepHint } from "../../StepHint";
import styles from "./EDSPrecheck.module.css";

export interface IEDSPrecheckProps extends ILangProps {
  checks: IPrecheckListItem[];
  isPhoneRegistrationAvailable: boolean;
  onRegisterPhoneClick: () => void;
}

const langDic = i18n.EDSPrecheck;
const commonLangDic = i18n.Common;

export const EDSPrecheck = ({
  lang,
  checks,
  isPhoneRegistrationAvailable,
  onRegisterPhoneClick,
}: IEDSPrecheckProps) => (
  <div className={styles.wrapper} data-testid="EDSPrecheck_WRAPPER">
    <PrecheckList checks={checks} />
    {isPhoneRegistrationAvailable && (
      <StepHint
        hints={[langDic.registerPhoneHint[lang]]}
        button={
          <Button
            variant="tinted"
            size="medium"
            aria-label={langDic.registerPhone[lang]}
            data-testid="EDSPrecheck_REGISTER_PHONE_BTN"
            onClick={onRegisterPhoneClick}
          >
            {langDic.registerPhone[lang]}
          </Button>
        }
      />
    )}
    <StepHint hints={[commonLangDic.precheckHint[lang]]} />
  </div>
);
