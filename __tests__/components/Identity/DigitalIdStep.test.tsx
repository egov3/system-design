import { fireEvent, render, screen } from "@testing-library/react";

import { DigitalIdStep } from "~components";
import { i18n } from "~constants/i18n";

describe("DigitalIdStep", () => {
  it("(1) Should show the default description and call onClick from the button", () => {
    const onClick = jest.fn();
    render(<DigitalIdStep lang="kk" onClick={onClick} />);

    expect(screen.getByTestId("DigitalIdStep_DESCRIPTION")).toHaveTextContent(
      i18n.DigitalIdStep.description.kk,
    );
    fireEvent.click(
      screen.getByRole("button", { name: i18n.DigitalIdStep.buttonLabel.kk }),
    );

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("(2) Should show the passed descriptions instead of the default one", () => {
    render(
      <DigitalIdStep
        lang="ru"
        descriptions={["Первый абзац", "Второй абзац"]}
        onClick={jest.fn()}
      />,
    );

    const paragraphs = screen.getAllByTestId("DigitalIdStep_DESCRIPTION");
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[1]).toHaveTextContent("Второй абзац");
  });
});
