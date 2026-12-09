import { render, screen } from "@testing-library/react";

import { IllustratedInstructions } from "~components";
import { steps } from "~constants/mockData";

import styles from "../../../src/components/Services/IllustratedInstructions/IllustratedInstructions.module.css";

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

  it("(2) Should center the content and pass the button class", () => {
    renderComponent({ isAlignedCenter: true, buttonClassName: "customButton" });

    expect(screen.getByTestId("IllustratedInstructions_WRAPPER")).toHaveClass(
      styles.centerAlign,
    );
    expect(screen.getByTestId("IllustratedInstructions_BUTTON")).toHaveClass(
      "customButton",
    );
  });
});
