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
  setIsNameChecked: (isChecked: boolean) => void;
  setIsAddressChecked: (isChecked: boolean) => void;
  setCause: (cause: string) => void;
}

const langDic = i18n.P3304CorrectionType;

export const P3304CorrectionType = ({
  lang,
  groupLabel,
  isNameChecked,
  isAddressChecked,
  cause,
  setIsNameChecked,
  setIsAddressChecked,
  setCause,
}: IP3304CorrectionTypeProps) => (
  <div className={styles.wrapper} data-testid="P3304CorrectionType_WRAPPER">
    <div
      role="group"
      aria-label={groupLabel}
      className={styles.checkboxes}
      data-testid="P3304CorrectionType_CHECKBOXES"
    >
      <Checkbox
        label={langDic.correctName[lang]}
        checked={isNameChecked}
        setChecked={setIsNameChecked}
      />
      <Checkbox
        label={langDic.correctAddress[lang]}
        checked={isAddressChecked}
        setChecked={setIsAddressChecked}
      />
    </div>
    <InputField
      id="P3304CorrectionType_CAUSE"
      type="text"
      labelText={langDic.cause[lang]}
      aria-label={langDic.cause[lang]}
      value={cause}
      onChange={(event) => {
        setCause(event.target.value);
      }}
      required={true}
      isClearable={true}
      data-testid="P3304CorrectionType_CAUSE"
    />
  </div>
);
