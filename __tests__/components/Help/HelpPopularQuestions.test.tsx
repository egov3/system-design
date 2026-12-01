import { fireEvent, render, screen, within } from "@testing-library/react";

import { HelpPopularQuestions } from "~components";
import { HELP_POPULAR_QUESTIONS } from "~constants/mock/HelpPopularQuestions";

const [questionWithAnswer, questionWithoutAnswer] = HELP_POPULAR_QUESTIONS;

const renderQuestions = (openQuestionId: string | null) => {
  const onToggle = jest.fn();
  render(
    <HelpPopularQuestions
      lang="kk"
      title="Танымал сұрақтар"
      questions={HELP_POPULAR_QUESTIONS}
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
      screen.getByRole("button", { name: questionWithoutAnswer.title }),
    );

    expect(onToggle).toHaveBeenCalledWith(questionWithoutAnswer.id);
  });

  it("(2) Should expand only the open question", () => {
    renderQuestions(questionWithAnswer.id);

    const [openContent, closedContent] =
      screen.getAllByTestId("Accordion_CONTENT");

    expect(openContent).not.toHaveAttribute("inert");
    expect(
      within(openContent).getByTestId("HelpQuestionAnswer_TITLE"),
    ).toHaveTextContent(questionWithAnswer.answer?.title ?? "");
    expect(closedContent).toHaveAttribute("inert");
  });

  it("(3) Should not render an answer that is not loaded yet", () => {
    renderQuestions(questionWithoutAnswer.id);

    const [, openContent] = screen.getAllByTestId("Accordion_CONTENT");

    expect(openContent).not.toHaveAttribute("inert");
    expect(
      within(openContent).queryByTestId("HelpQuestionAnswer_WRAPPER"),
    ).not.toBeInTheDocument();
  });
});
