import { HelpIcon } from "@egov3/graphics/General/Help";

import type { ILangProps } from "~interfaces/common";
import type { ITabItem } from "~interfaces/TabButtons";

import { i18n } from "~constants/i18n";

import { Accordion } from "../../../baseComponents/Accordion";
import { EmptyState } from "../../../baseComponents/EmptyState";
import { Label } from "../../../baseComponents/Label";
import { TabButtons } from "../../../baseComponents/TabButtons";
import { Typography } from "../../../baseComponents/Typography";
import {
  type IHelpQuestionAnswerProps,
  HelpQuestionAnswer,
} from "../HelpQuestionAnswer";
import styles from "./HelpPopularQuestions.module.css";

export interface IHelpPopularQuestion {
  id: string;
  title: string;
  answer?: Omit<IHelpQuestionAnswerProps, "lang"> | null;
}

export interface IHelpPopularQuestionsTabs {
  items: ITabItem[];
  activeTab: string;
  onChange: (tabKey: string) => void;
}

export interface IHelpPopularQuestionsProps extends ILangProps {
  title: string;
  questions: IHelpPopularQuestion[];
  openQuestionId: string | null;
  onToggle: (questionId: string) => void;
  tabs?: IHelpPopularQuestionsTabs;
}

const langDic = i18n.HelpPopularQuestions;

export const HelpPopularQuestions = ({
  lang,
  title,
  questions,
  openQuestionId,
  onToggle,
  tabs,
}: IHelpPopularQuestionsProps) => (
  <div className={styles.wrapper} data-testid="HelpPopularQuestions_WRAPPER">
    <Label isSpaced={true} text={title} variant="big" />
    {tabs !== undefined && (
      <div className={styles.tabs} data-testid="HelpPopularQuestions_TABS">
        <TabButtons
          activeTab={tabs.activeTab}
          handleClick={tabs.onChange}
          tabDocLabels={tabs.items}
        />
      </div>
    )}
    <div className={styles.list} data-testid="HelpPopularQuestions_LIST">
      {questions.length === 0 && (
        <EmptyState
          description={langDic.EmptyList[lang]}
          icon={
            <HelpIcon
              fill="var(--icon-secondary-color)"
              width={32}
              height={32}
              data-testid="HelpPopularQuestions_EMPTY_ICON"
            />
          }
        />
      )}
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
          {question.answer && (
            <HelpQuestionAnswer lang={lang} {...question.answer} />
          )}
          {question.answer === null && (
            <Typography
              className={styles.empty}
              data-testid="HelpPopularQuestions_EMPTY"
              fontClass="body2Regular"
              tag="p"
            >
              {langDic.EmptyAnswer[lang]}
            </Typography>
          )}
        </Accordion>
      ))}
    </div>
  </div>
);
