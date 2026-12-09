import { useId } from "react";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { InputField } from "../../../../baseComponents/InputField";
import { ConsentCheckbox } from "../../ConsentCheckbox";
import { PreviewSection } from "../../PreviewSection";
import { type IS022OfferTableProps, S022OfferTable } from "../S022OfferTable";
import styles from "./S022PreviewStep.module.css";

export interface IS022PreviewStepProps extends ILangProps {
  iin: string;
  fullName: string;
  program: string;
  profession: string;
  consentText: string;
  offer: Pick<IS022OfferTableProps, "type" | "vacancies" | "lessons">;
  onEditProgram: () => void;
  onEditOffer: () => void;
}

const langDic = i18n.S022PreviewStep;

export const S022PreviewStep = ({
  lang,
  iin,
  fullName,
  program,
  profession,
  consentText,
  offer,
  onEditProgram,
  onEditOffer,
}: IS022PreviewStepProps) => {
  const id = useId();
  return (
    <div className={styles.wrapper} data-testid="S022PreviewStep_WRAPPER">
      <PreviewSection lang={lang} label={langDic.applicantSection[lang]}>
        <InputField
          id={`${id}-iin`}
          labelText={langDic.iin[lang]}
          value={iin}
          disabled={true}
          data-testid="S022PreviewStep_IIN"
        />
        <InputField
          id={`${id}-fullName`}
          labelText={langDic.fullName[lang]}
          value={fullName}
          disabled={true}
          data-testid="S022PreviewStep_FULL_NAME"
        />
      </PreviewSection>
      <PreviewSection
        lang={lang}
        label={langDic.programSection[lang]}
        onEdit={onEditProgram}
      >
        <InputField
          id={`${id}-program`}
          labelText={langDic.program[lang]}
          value={program}
          disabled={true}
          data-testid="S022PreviewStep_PROGRAM"
        />
        <InputField
          id={`${id}-profession`}
          labelText={langDic.profession[lang]}
          value={profession}
          disabled={true}
          data-testid="S022PreviewStep_PROFESSION"
        />
        <ConsentCheckbox
          lang={lang}
          isChecked={true}
          isDisabled={true}
          modalText={consentText}
          label={langDic.consentAccepted[lang]}
          actionLabel={langDic.consentLink[lang]}
        />
      </PreviewSection>
      <PreviewSection
        lang={lang}
        label={langDic.offerSection[lang]}
        onEdit={onEditOffer}
      >
        <S022OfferTable lang={lang} {...offer} />
      </PreviewSection>
    </div>
  );
};
