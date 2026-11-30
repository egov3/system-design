import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { RadioGroup } from "../../../baseComponents/RadioGroup";
import { StepsLabel } from "../StepsLabel";

export interface IYesNoQuestionProps extends ILangProps {
  name: string;
  question: string;
  answer: string;
  setAnswer: (answer: string) => void;
}

const langDic = i18n.YesNoQuestion;

export const YesNoQuestion = ({
  lang,
  name,
  question,
  answer,
  setAnswer,
}: IYesNoQuestionProps) => (
  <div data-testid="YesNoQuestion_WRAPPER">
    <StepsLabel label={question} />
    <RadioGroup
      name={name}
      direction="horizontal"
      legend={question}
      radioGroupItems={[
        { value: "yes", label: langDic.yes[lang] },
        { value: "no", label: langDic.no[lang] },
      ]}
      selectedOption={answer}
      setSelectedOption={setAnswer}
    />
  </div>
);
