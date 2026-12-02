import { fireEvent, render, screen, within } from "@testing-library/react";

import { HelpPopularQuestions } from "~components";
import { HELP_POPULAR_QUESTIONS } from "~constants/mock/HelpPopularQuestions";

const [answeredQuestion, unansweredQuestion] = HELP_POPULAR_QUESTIONS.ITEMS;

const renderQuestions = (openQuestionId: string | null) => {
  const onToggle = jest.fn();
  render(
    <HelpPopularQuestions
      lang="kk"
      title={HELP_POPULAR_QUESTIONS.TITLE}
      questions={HELP_POPULAR_QUESTIONS.ITEMS}
      openQuestionId={openQuestionId}
      onToggle={onToggle}
    />,
  );

  return onToggle;
};

describe("HelpPopularQuestions", () => {
  it("(1) Should call onToggle with the clicked question id", () => {
    const onToggle = renderQuestions(null);

    fireEvent.click(
      screen.getByRole("button", { name: unansweredQuestion.title }),
    );

    expect(onToggle).toHaveBeenCalledWith(unansweredQuestion.id);
  });

  it("(2) Should expand only the open question", () => {
    renderQuestions(answeredQuestion.id);

    const [openContent, closedContent] =
      screen.getAllByTestId("Accordion_CONTENT");

    expect(openContent).not.toHaveAttribute("inert");
    expect(
      within(openContent).getByTestId("HelpQuestionAnswer_TITLE"),
    ).toHaveTextContent(answeredQuestion.answer?.title ?? "");
    expect(closedContent).toHaveAttribute("inert");
  });

  it("(3) Should not render an answer that is not loaded yet", () => {
    renderQuestions(unansweredQuestion.id);

    const [, openContent] = screen.getAllByTestId("Accordion_CONTENT");

    expect(
      within(openContent).queryByTestId("HelpQuestionAnswer_WRAPPER"),
    ).not.toBeInTheDocument();
  });
});
