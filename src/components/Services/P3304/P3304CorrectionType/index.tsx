import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Checkbox } from "../../../../baseComponents/Checkbox";
import { InputField } from "../../../../baseComponents/InputField";
import styles from "./P3304CorrectionType.module.css";

export interface IP3304CorrectionTypeProps extends ILangProps {
  groupLabel: string;
  isNameChecked: boolean;
  isAddressChecked: boolean;
  cause: string;
  onNameChange: (isChecked: boolean) => void;
  onAddressChange: (isChecked: boolean) => void;
  onCauseChange: (cause: string) => void;
}

const langDic = i18n.P3304CorrectionType;

export const P3304CorrectionType = ({
  lang,
  groupLabel,
  isNameChecked,
  isAddressChecked,
  cause,
  onNameChange,
  onAddressChange,
  onCauseChange,
}: IP3304CorrectionTypeProps) => (
  <div className={styles.wrapper} data-testid="P3304CorrectionType_WRAPPER">
    <fieldset
      className={styles.group}
      aria-label={groupLabel}
      data-testid="P3304CorrectionType_CHECKBOXES"
    >
      <Checkbox
        label={langDic.correctName[lang]}
        checked={isNameChecked}
        setChecked={onNameChange}
      />
      <Checkbox
        label={langDic.correctAddress[lang]}
        checked={isAddressChecked}
        setChecked={onAddressChange}
      />
    </fieldset>
    <InputField
      id="P3304CorrectionType_CAUSE"
      labelText={langDic.cause[lang]}
      aria-label={langDic.cause[lang]}
      value={cause}
      onChange={(event) => {
        onCauseChange(event.target.value);
      }}
      required={true}
      isClearable={true}
      data-testid="P3304CorrectionType_CAUSE"
    />
  </div>
);
