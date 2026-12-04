import { fireEvent, render, screen } from "@testing-library/react";

import { HelpPopularQuestions } from "~components";
import { HELP_POPULAR_QUESTIONS } from "~constants/mock/HelpPopularQuestions";

const [question] = HELP_POPULAR_QUESTIONS.ITEMS;

describe("HelpPopularQuestions", () => {
  it("(1) Should call onToggle with the clicked question id", () => {
    const onToggle = jest.fn();
    render(
      <HelpPopularQuestions
        lang="kk"
        title={HELP_POPULAR_QUESTIONS.TITLE}
        questions={HELP_POPULAR_QUESTIONS.ITEMS}
        openQuestionId={null}
        onToggle={onToggle}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: question.title }));

    expect(onToggle).toHaveBeenCalledWith(question.id);
  });
});
