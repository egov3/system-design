import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import type { IPrecheckListItem } from "../../PrecheckList";
import { PrecheckList } from "../../PrecheckList";
import { StepHint } from "../../StepHint";
import styles from "./S022Precheck.module.css";

export interface IS022PrecheckProps extends ILangProps {
  checks: IPrecheckListItem[];
}

const commonLangDic = i18n.Common;

export const S022Precheck = ({ lang, checks }: IS022PrecheckProps) => (
  <div className={styles.wrapper} data-testid="S022Precheck_WRAPPER">
    <PrecheckList checks={checks} />
    <StepHint hints={[commonLangDic.precheckHint[lang]]} />
  </div>
);
