import { fireEvent, render, screen } from "@testing-library/react";

import { SelectBoxButton } from "~baseComponents";

const setIsOpen = jest.fn();

describe("SelectBox", () => {
  it("(1) Should change title style if modal value is empty", () => {
    render(
      <SelectBoxButton
        handleClick={setIsOpen}
        modalValue=""
        labelText="SelectBox"
        disabled={false}
        error={false}
      />,
    );

    const label = screen.getByTestId("SelectBoxModal_LABEL");
    expect(label).toHaveClass("body2Regular");
  });

  it("(2) Should call setIsOpen when clicked", () => {
    render(
      <SelectBoxButton
        handleClick={setIsOpen}
        modalValue="select value"
        labelText="SelectBox"
        disabled={false}
        error={false}
      />,
    );

    const button = screen.getByTestId("SelectBoxModal_BUTTON");

    fireEvent.click(button);

    expect(setIsOpen).toHaveBeenCalled();
  });

  it("(3) Should change title style when error true", () => {
    render(
      <SelectBoxButton
        handleClick={setIsOpen}
        modalValue="select value"
        labelText="SelectBox"
        disabled={false}
        error={true}
      />,
    );

    const selectElement = screen.getByTestId("SelectBoxModal_LABEL");
    expect(selectElement).toHaveClass("errorLabel");
  });

  it("(4) Should expand chevron and expose aria-expanded when open", () => {
    render(
      <SelectBoxButton
        handleClick={setIsOpen}
        modalValue=""
        labelText="SelectBox"
        disabled={false}
        isOpen={true}
      />,
    );

    expect(screen.getByRole("button", { name: "SelectBox" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    const chevron = screen.getByTestId("SelectBoxModal_CHEVRON_ICON");
    expect(chevron).toHaveClass("chevronIconOpen");
    expect(chevron).toHaveAttribute("aria-hidden", "true");
  });

  it("(5) Should hide the arrow when the field is disabled", () => {
    render(
      <SelectBoxButton
        labelText="Регион"
        modalValue="Астана"
        disabled={true}
        handleClick={jest.fn()}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Регион Астана" }),
    ).toBeDisabled();
    expect(screen.queryByTestId("SelectBoxModal_CHEVRON_ICON")).toBeNull();
  });

  it("(6) Should link the hint text to the button", () => {
    render(
      <SelectBoxButton
        labelText="Регион"
        modalValue="Астана"
        disabled={false}
        hintText="Подсказка"
        handleClick={jest.fn()}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Регион Астана" }),
    ).toHaveAccessibleDescription("Подсказка");
  });
});
