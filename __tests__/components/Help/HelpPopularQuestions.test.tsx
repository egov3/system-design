import { fireEvent, render, screen } from "@testing-library/react";

import { HelpPopularQuestions } from "~components";
import { i18n } from "~constants/i18n";
import { HELP_POPULAR_QUESTIONS } from "~constants/mock/HelpPopularQuestions";

const [question] = HELP_POPULAR_QUESTIONS.ITEMS;
const onToggle = jest.fn();

const renderQuestions = (questions = HELP_POPULAR_QUESTIONS.ITEMS) =>
  render(
    <HelpPopularQuestions
      lang="kk"
      title={HELP_POPULAR_QUESTIONS.TITLE}
      questions={questions}
      openQuestionId={null}
      onToggle={onToggle}
    />,
  );

describe("HelpPopularQuestions", () => {
  it("(1) Should call onToggle with the clicked question id", () => {
    renderQuestions();

    fireEvent.click(screen.getByRole("button", { name: question.title }));

    expect(onToggle).toHaveBeenCalledWith(question.id);
  });

  it("(2) Should show the empty list text when there are no questions", () => {
    renderQuestions([]);

    expect(screen.queryByTestId("HelpPopularQuestions_LIST")).toBeNull();
    expect(screen.getByTestId("HelpPopularQuestions_EMPTY")).toHaveTextContent(
      i18n.HelpPopularQuestions.EmptyList.kk,
    );
  });
});
