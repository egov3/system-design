import { render, screen } from "@testing-library/react";

import { StepHint } from "~components";

describe("StepHint", () => {
  it("(1) Should render one paragraph per hint in the given order", () => {
    render(<StepHint hints={["Первая строка", "Вторая строка"]} />);

    const hints = screen.getAllByTestId("StepHint_TEXT");

    expect(hints).toHaveLength(2);
    expect(hints[0]).toHaveTextContent("Первая строка");
    expect(hints[1]).toHaveTextContent("Вторая строка");
  });
});
