import { fireEvent, render, screen } from "@testing-library/react";

import { CustomRadioButton, RadioGroup } from "~baseComponents";

const radioGroupItems = [
  { label: "ID card", value: "idCard" },
  { label: "Passport", value: "passport", hintText: "For travel abroad" },
];
const name = "documentType";
const legend = "Select a document type";

const setSelectedOption = jest.fn();

describe("RadioGroup", () => {
  it("(1) Should display hint text and check option if clicked", () => {
    render(
      <RadioGroup
        radioGroupItems={radioGroupItems}
        setSelectedOption={setSelectedOption}
        selectedOption={radioGroupItems[0].value}
        name={name}
        legend={legend}
      />,
    );

    expect(screen.getByTestId("RadioGroupItemHint_TEXT")).toBeInTheDocument();
    const options = screen.getAllByTestId("RadioGroupItem_LABEL");

    fireEvent.click(options[1]);

    expect(setSelectedOption).toHaveBeenCalledWith("passport");
  });

  it("(2) Should name the group by legend and pass name and required to inputs", () => {
    render(
      <RadioGroup
        radioGroupItems={radioGroupItems}
        setSelectedOption={setSelectedOption}
        selectedOption=""
        name={name}
        legend={legend}
        required
      />,
    );

    expect(screen.getByRole("group", { name: legend })).toBeInTheDocument();
    for (const input of screen.getAllByRole("radio")) {
      expect(input).toHaveAttribute("name", name);
      expect(input).toBeRequired();
    }
  });

  it("(3) Should be vertical by default and horizontal when direction is set", () => {
    const { rerender } = render(
      <RadioGroup
        radioGroupItems={radioGroupItems}
        setSelectedOption={setSelectedOption}
        selectedOption=""
        name={name}
        legend={legend}
      />,
    );
    const fieldset = screen.getByTestId("RadioGroup_FIELDSET");
    expect(fieldset).not.toHaveClass("horizontal");

    rerender(
      <RadioGroup
        radioGroupItems={radioGroupItems}
        setSelectedOption={setSelectedOption}
        selectedOption=""
        name={name}
        legend={legend}
        direction="horizontal"
      />,
    );
    expect(fieldset).toHaveClass("horizontal");
  });

  it("(4) Should hide the label visually and keep it as the radio name", () => {
    render(
      <CustomRadioButton
        label={legend}
        name={name}
        value={radioGroupItems[0].value}
        checked={false}
        onChange={setSelectedOption}
        isLabelHidden={true}
      />,
    );

    expect(screen.getByTestId("RadioGroupItem_LABEL")).toHaveClass(
      "labelHidden",
    );
    expect(screen.getByRole("radio", { name: legend })).toBeInTheDocument();
  });
});
