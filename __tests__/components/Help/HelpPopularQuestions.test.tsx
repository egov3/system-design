import { fireEvent, render, screen } from "@testing-library/react";

import { HelpPopularQuestions } from "~components";
import { i18n } from "~constants/i18n";
import { HELP_POPULAR_QUESTIONS } from "~constants/mock/HelpPopularQuestions";

const [question, pendingQuestion] = HELP_POPULAR_QUESTIONS.ITEMS;

const renderQuestions = (
  openQuestionId: string | null,
  questions = HELP_POPULAR_QUESTIONS.ITEMS,
) => {
  const onToggle = jest.fn();
  render(
    <HelpPopularQuestions
      lang="kk"
      title={HELP_POPULAR_QUESTIONS.TITLE}
      questions={questions}
      openQuestionId={openQuestionId}
      onToggle={onToggle}
    />,
  );

  return onToggle;
};

describe("HelpPopularQuestions", () => {
  it("(1) Should call onToggle with the clicked question id", () => {
    const onToggle = renderQuestions(null);

    fireEvent.click(screen.getByRole("button", { name: question.title }));

    expect(onToggle).toHaveBeenCalledWith(question.id);
  });

  it("(2) Should call tabs onChange with the clicked tab key", () => {
    const onChange = jest.fn();
    render(
      <HelpPopularQuestions
        lang="kk"
        title={HELP_POPULAR_QUESTIONS.TITLE}
        questions={HELP_POPULAR_QUESTIONS.ITEMS}
        openQuestionId={null}
        onToggle={jest.fn()}
        tabs={{
          items: HELP_POPULAR_QUESTIONS.TABS,
          activeTab: HELP_POPULAR_QUESTIONS.TABS[0].key,
          onChange,
        }}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: HELP_POPULAR_QUESTIONS.TABS[1].text }),
    );

    expect(onChange).toHaveBeenCalledWith(HELP_POPULAR_QUESTIONS.TABS[1].key);
  });

  it("(3) Should render nothing for an answer that is not loaded yet", () => {
    renderQuestions(pendingQuestion.id);

    const [, openContent] = screen.getAllByTestId("Accordion_CONTENT");

    expect(openContent).not.toHaveAttribute("inert");
    expect(openContent.firstElementChild).toBeEmptyDOMElement();
  });

  it("(4) Should show the empty state when there are no questions", () => {
    renderQuestions(null, []);

    expect(screen.queryByTestId("Accordion_CONTENT")).not.toBeInTheDocument();
    expect(
      screen.getByTestId("HelpPopularQuestions_EMPTY_ICON"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("EmptyState_DESCRIPTION")).toHaveTextContent(
      i18n.HelpPopularQuestions.EmptyList.kk,
    );
  });
});
