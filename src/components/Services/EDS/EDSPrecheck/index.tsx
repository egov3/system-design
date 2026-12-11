import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Button } from "../../../../baseComponents/Button";
import type { IPrecheckListItem } from "../../PrecheckList";
import { PrecheckStep } from "../../PrecheckStep";
import { StepHint } from "../../StepHint";

export interface IEDSPrecheckProps extends ILangProps {
  checks: IPrecheckListItem[];
  onRegisterPhoneClick?: () => void;
}

const langDic = i18n.EDSPrecheck;

export const EDSPrecheck = ({
  lang,
  checks,
  onRegisterPhoneClick,
}: IEDSPrecheckProps) => (
  <PrecheckStep
    lang={lang}
    checks={checks}
    action={
      onRegisterPhoneClick && (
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
      )
    }
  />
);
