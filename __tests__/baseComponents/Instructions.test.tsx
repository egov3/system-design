import { render, screen } from "@testing-library/react";

import { Instructions } from "~baseComponents";
import { steps } from "~constants/mockData";

describe("Instructions", () => {
  it("(1) Should render instruction steps text", () => {
    render(<Instructions instructions={steps} lang="ru" />);

    expect(
      screen.getAllByTestId("InstructionsListItem_TEXT")[0],
    ).toHaveTextContent(steps[0].ru);
    expect(
      screen.getAllByTestId("InstructionsListItem_TEXT")[1],
    ).toHaveTextContent(steps[1].ru);
  });

  it("(2) Should apply the passed class to the list", () => {
    render(
      <Instructions instructions={steps} lang="ru" className="custom-class" />,
    );

    expect(screen.getByTestId("InstructionsOrder_LIST")).toHaveClass(
      "custom-class",
    );
  });
});
