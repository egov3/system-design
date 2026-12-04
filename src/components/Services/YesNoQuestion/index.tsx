import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { RadioQuestion } from "../RadioQuestion";

export type TYesNoAnswer = "yes" | "no";

export interface IYesNoQuestionProps extends ILangProps {
  name: string;
  question: string;
  answer: TYesNoAnswer | null;
  onChange: (answer: TYesNoAnswer) => void;
  isMobile?: boolean;
}
const langDic = i18n.YesNoQuestion;
export const YesNoQuestion = ({
  lang,
  name,
  question,
  answer,
  onChange,
  isMobile = false,
}: IYesNoQuestionProps) => (
  <RadioQuestion
    name={name}
    question={question}
    direction="horizontal"
    isMobile={isMobile}
    items={[
      { value: "yes", label: langDic.yes[lang] },
      { value: "no", label: langDic.no[lang] },
    ]}
    selected={answer}
    onChange={(value) => {
      onChange(value === "yes" ? "yes" : "no");
    }}
  />
);
