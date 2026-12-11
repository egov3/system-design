import type { JSX } from "react";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import type { IPrecheckListItem } from "../PrecheckList";
import { PrecheckList } from "../PrecheckList";
import { StepHint } from "../StepHint";
import styles from "./PrecheckStep.module.css";

export interface IPrecheckStepProps extends ILangProps {
  checks: IPrecheckListItem[];
  action?: JSX.Element;
}

const langDic = i18n.Common;

export const PrecheckStep = ({ lang, checks, action }: IPrecheckStepProps) => (
  <div className={styles.wrapper} data-testid="PrecheckStep_WRAPPER">
    <PrecheckList checks={checks} />
    {action}
    <StepHint hints={[langDic.precheckHint[lang]]} />
  </div>
);
