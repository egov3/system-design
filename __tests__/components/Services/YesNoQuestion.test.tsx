import { fireEvent, render, screen } from "@testing-library/react";

import { YesNoQuestion } from "~components";
import { i18n } from "~constants/i18n";

const langDic = i18n.YesNoQuestion;
const question = "У вас имеется активная подписка. Желаете отписаться?";
describe("YesNoQuestion", () => {
  it("(1) Should render without a selected answer and handles both answers", () => {
    const onChange = jest.fn();
    const component = (answer: "yes" | "no" | null) => (
      <YesNoQuestion
        lang="ru"
        name="unsubscribe"
        question={question}
        answer={answer}
        onChange={onChange}
      />
    );
    const { rerender } = render(component(null));
    const yes = screen.getByRole("radio", { name: langDic.yes.ru });
    const no = screen.getByRole("radio", { name: langDic.no.ru });
    expect(screen.getByTestId("SectionTitle_TEXT")).toHaveTextContent(question);
    expect(yes).not.toBeChecked();
    expect(no).not.toBeChecked();
    fireEvent.click(yes);
    expect(onChange).toHaveBeenCalledWith("yes");
    rerender(component("yes"));
    expect(yes).toBeChecked();
    fireEvent.click(no);
    expect(onChange).toHaveBeenLastCalledWith("no");
  });
});
