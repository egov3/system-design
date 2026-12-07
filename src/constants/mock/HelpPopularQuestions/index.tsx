import { ACCORDION_MOCK } from "~constants/mock/Accordion";
import { HELP_QUESTION_ANSWER } from "~constants/mock/HelpQuestionAnswer";

export const HELP_POPULAR_QUESTIONS = {
  TITLE: "Популярные вопросы",
  ITEMS: [
    {
      id: "question-1",
      title: ACCORDION_MOCK.TITLE,
      answer: {
        title: HELP_QUESTION_ANSWER.TITLE,
        updatedDate: HELP_QUESTION_ANSWER.UPDATED_DATE,
        html: HELP_QUESTION_ANSWER.HTML,
      },
    },
    {
      id: "question-2",
      title: "Как изменить номер телефона?",
      answer: {
        title: "Как изменить номер телефона?",
        updatedDate: HELP_QUESTION_ANSWER.UPDATED_DATE,
        html: HELP_QUESTION_ANSWER.HTML,
      },
    },
  ],
  TABS: [
    { key: "all", text: "Все" },
    { key: "top", text: "Топовые вопросы" },
    { key: "payment-status", text: "Статус последнего платежа" },
  ],
};
