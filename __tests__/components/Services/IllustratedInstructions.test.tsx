import { fireEvent, render, screen } from "@testing-library/react";

import { IllustratedInstructions } from "~components";
import { steps } from "~constants/mockData";

const renderComponent = (
  props: Partial<Parameters<typeof IllustratedInstructions>[0]> = {},
) =>
  render(
    <IllustratedInstructions
      illustration={<img alt="" data-testid="Test_ILLUSTRATION" />}
      instructions={steps}
      buttonText="Ввести код"
      lang="ru"
      {...props}
    />,
  );

describe("IllustratedInstructions", () => {
  it("(1) Should render the illustration, the steps and the button", () => {
    renderComponent();

    expect(screen.getByTestId("Test_ILLUSTRATION")).toBeInTheDocument();
    expect(screen.getAllByTestId("InstructionsListItem_TEXT")).toHaveLength(
      steps.length,
    );
    expect(
      screen.getByTestId("IllustratedInstructions_BUTTON"),
    ).toHaveTextContent("Ввести код");
  });

  it("(2) Should call the handler on the button click", () => {
    const onButtonClick = jest.fn();
    renderComponent({ onButtonClick });

    fireEvent.click(screen.getByTestId("IllustratedInstructions_BUTTON"));

    expect(onButtonClick).toHaveBeenCalledTimes(1);
  });

  it("(3) Should disable the button", () => {
    const onButtonClick = jest.fn();
    renderComponent({ onButtonClick, isButtonDisabled: true });

    fireEvent.click(screen.getByTestId("IllustratedInstructions_BUTTON"));

    expect(screen.getByTestId("IllustratedInstructions_BUTTON")).toBeDisabled();
    expect(onButtonClick).not.toHaveBeenCalled();
  });

  it("(4) Should center the block", () => {
    renderComponent({ isAlignedCenter: true });

    expect(screen.getByTestId("IllustratedInstructions_WRAPPER")).toHaveClass(
      "centerAlign",
    );
  });
});
