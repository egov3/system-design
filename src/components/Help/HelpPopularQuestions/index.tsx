import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Accordion } from "../../../baseComponents/Accordion";
import { Label } from "../../../baseComponents/Label";
import { Typography } from "../../../baseComponents/Typography";
import {
  type IHelpQuestionAnswerProps,
  HelpQuestionAnswer,
} from "../HelpQuestionAnswer";
import styles from "./HelpPopularQuestions.module.css";

export interface IHelpPopularQuestion {
  id: string;
  title: string;
  answer: Omit<IHelpQuestionAnswerProps, "lang"> | null;
}

export interface IHelpPopularQuestionsProps extends ILangProps {
  title: string;
  questions: IHelpPopularQuestion[];
  openQuestionId: string | null;
  onToggle: (questionId: string) => void;
}

const langDic = i18n.HelpPopularQuestions;

export const HelpPopularQuestions = ({
  lang,
  title,
  questions,
  openQuestionId,
  onToggle,
}: IHelpPopularQuestionsProps) => (
  <div className={styles.wrapper} data-testid="HelpPopularQuestions_WRAPPER">
    <Label isSpaced={true} text={title} variant="big" />
    {questions.length === 0 ? (
      <Typography
        className={styles.empty}
        data-testid="HelpPopularQuestions_EMPTY"
        fontClass="body2Regular"
        tag="p"
      >
        {langDic.EmptyList[lang]}
      </Typography>
    ) : (
      <div className={styles.list} data-testid="HelpPopularQuestions_LIST">
        {questions.map((question) => (
          <Accordion
            key={question.id}
            open={question.id === openQuestionId}
            setOpen={() => {
              onToggle(question.id);
            }}
            title={
              <Typography
                data-testid="HelpPopularQuestions_ITEM"
                fontClass="body1Regular"
                tag="span"
              >
                {question.title}
              </Typography>
            }
            variant="cell"
          >
            {question.answer !== null && (
              <HelpQuestionAnswer lang={lang} {...question.answer} />
            )}
          </Accordion>
        ))}
      </div>
    )}
  </div>
);
