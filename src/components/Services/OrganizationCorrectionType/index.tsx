import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Checkbox } from "../../../baseComponents/Checkbox";
import { InputField } from "../../../baseComponents/InputField";
import styles from "./OrganizationCorrectionType.module.css";

export interface IOrganizationCorrectionTypeProps extends ILangProps {
  legend: string;
  isNameChecked: boolean;
  isAddressChecked: boolean;
  cause: string;
  setIsNameChecked: (isChecked: boolean) => void;
  setIsAddressChecked: (isChecked: boolean) => void;
  setCause: (cause: string) => void;
}

const langDic = i18n.OrganizationCorrectionType;

export const OrganizationCorrectionType = ({
  lang,
  legend,
  isNameChecked,
  isAddressChecked,
  cause,
  setIsNameChecked,
  setIsAddressChecked,
  setCause,
}: IOrganizationCorrectionTypeProps) => (
  <div
    className={styles.wrapper}
    data-testid="OrganizationCorrectionType_WRAPPER"
  >
    <fieldset
      className={styles.checkboxes}
      data-testid="OrganizationCorrectionType_CHECKBOXES"
    >
      <legend
        className={styles.legend}
        data-testid="OrganizationCorrectionType_LEGEND"
      >
        {legend}
      </legend>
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
    </fieldset>
    <InputField
      id="OrganizationCorrectionType_CAUSE"
      type="text"
      labelText={langDic.cause[lang]}
      aria-label={langDic.cause[lang]}
      value={cause}
      onChange={(event) => {
        setCause(event.target.value);
      }}
      required={true}
      isClearable={true}
      data-testid="OrganizationCorrectionType_CAUSE"
    />
  </div>
);
