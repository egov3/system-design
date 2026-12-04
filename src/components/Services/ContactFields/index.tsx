import { useId } from "react";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { InputField } from "../../../baseComponents/InputField";
import { SectionTitle } from "../SectionTitle";
import styles from "./ContactFields.module.css";

export interface IContactFieldsProps extends ILangProps {
  title?: string;
  phone: string;
  email: string;
  setPhone: (phone: string) => void;
  setEmail: (email: string) => void;
  isPhoneError?: boolean;
  phoneHintText?: string;
  onPhoneFocusChange?: (isFocused: boolean) => void;
  isEmailError?: boolean;
  emailHintText?: string;
  onEmailFocusChange?: (isFocused: boolean) => void;
}

const langDic = i18n.ContactFields;

export const ContactFields = ({
  lang,
  title,
  phone,
  email,
  setPhone,
  setEmail,
  isPhoneError,
  phoneHintText,
  onPhoneFocusChange,
  isEmailError,
  emailHintText,
  onEmailFocusChange,
}: IContactFieldsProps) => {
  const id = useId();

  return (
    <div className={styles.wrapper} data-testid="ContactFields_WRAPPER">
      {title && <SectionTitle label={title} />}
      <div className={styles.fields} data-testid="ContactFields_FIELDS">
        <InputField
          id={`${id}-phone`}
          labelText={langDic.phone[lang]}
          aria-label={langDic.phone[lang]}
          value={phone}
          onChange={(event) => {
            setPhone(event.target.value);
          }}
          isClearable={true}
          isError={isPhoneError}
          hintText={phoneHintText}
          setIsFocused={onPhoneFocusChange}
          data-testid="ContactFields_INPUT_PHONE"
        />
        <InputField
          id={`${id}-email`}
          type="email"
          labelText={langDic.email[lang]}
          aria-label={langDic.email[lang]}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
          }}
          isClearable={true}
          isError={isEmailError}
          hintText={emailHintText}
          setIsFocused={onEmailFocusChange}
          data-testid="ContactFields_INPUT_EMAIL"
        />
      </div>
    </div>
  );
};
