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

  it("(2) Should render only the button without hints and nothing without both", () => {
    const { rerender } = render(
      <StepHint hints={[]} button={<button type="button">Подробнее</button>} />,
    );

    expect(screen.getByTestId("StepHint_WRAPPER")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Подробнее" }),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("StepHint_TEXT")).not.toBeInTheDocument();

    rerender(<StepHint hints={[]} />);

    expect(screen.queryByTestId("StepHint_WRAPPER")).not.toBeInTheDocument();
  });
});
