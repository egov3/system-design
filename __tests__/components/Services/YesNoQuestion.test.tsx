import { fireEvent, render, screen } from "@testing-library/react";

import { YesNoQuestion } from "~components";
import { i18n } from "~constants/i18n";

const langDic = i18n.YesNoQuestion;
const question = "У вас имеется активная подписка. Желаете отписаться?";

describe("YesNoQuestion", () => {
  it("(1) Should render the question with the selected answer and pass the new answer", () => {
    const setAnswer = jest.fn();
    render(
      <YesNoQuestion
        lang="ru"
        name="unsubscribe"
        question={question}
        answer="no"
        setAnswer={setAnswer}
      />,
    );

    expect(screen.getByTestId("StepsLabel_TITLE")).toHaveTextContent(question);
    expect(screen.getByRole("group", { name: question })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: langDic.no.ru })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: langDic.yes.ru }));

    expect(setAnswer).toHaveBeenCalledWith("yes");
  });
});
