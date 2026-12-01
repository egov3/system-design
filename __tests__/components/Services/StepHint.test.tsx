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

  it("(2) Should render the button when there are no hints", () => {
    render(
      <StepHint hints={[]} button={<button type="button">Подробнее</button>} />,
    );

    expect(screen.getByTestId("StepHint_WRAPPER")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Подробнее" }),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("StepHint_TEXT")).not.toBeInTheDocument();
  });

  it("(3) Should render nothing without hints and button", () => {
    render(<StepHint hints={[]} />);

    expect(screen.queryByTestId("StepHint_WRAPPER")).not.toBeInTheDocument();
  });
});
