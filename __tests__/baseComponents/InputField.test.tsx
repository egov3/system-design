import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";

import { InputField } from "~baseComponents";

describe("InputField", () => {
  it("(1) Should handle focus", () => {
    const handleFocus = jest.fn();

    render(
      <InputField
        id="input"
        aria-label="input field"
        labelText="Test label"
        variant="code"
        isClearable={true}
        setIsFocused={handleFocus}
      />,
    );

    const inputElement = screen.getByTestId("InputField_INPUT");

    fireEvent.focus(inputElement);
    expect(handleFocus).toHaveBeenCalled();
  });

  it("(2) Should clear input when clear icon is clicked", async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();

    render(
      <InputField
        id="input"
        aria-label="input field"
        isClearable={true}
        isFocused={true}
        value="Some text"
        onChange={handleChange}
      />,
    );

    const input = screen.getByTestId("InputField_INPUT");
    input.focus();

    const clearIcon = await screen.findByTestId("Icons_CLEAR");
    await user.click(clearIcon);
    expect(input).toHaveFocus();

    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({ value: "" }),
      }),
    );
  });

  it("(3) Should handle press enter key", () => {
    const handleEnterPress = jest.fn();

    render(
      <InputField
        id="input"
        aria-label="input field"
        labelText="Test label"
        onEnterPress={handleEnterPress}
      />,
    );

    const inputElement = screen.getByTestId("InputField_INPUT");

    fireEvent.keyDown(inputElement, { key: "Enter", code: "Enter" });

    expect(handleEnterPress).toHaveBeenCalled();
  });

  it("(4) Should provide correct ref for input element", () => {
    let refValue: HTMLInputElement | null = null;

    const TestComponent = () => {
      const ref = React.useRef<HTMLInputElement>(null);

      React.useEffect(() => {
        refValue = ref.current;
      }, []);

      return (
        <InputField
          ref={ref}
          id="input"
          aria-label="input field"
          labelText="Test label"
          value="Test value"
        />
      );
    };

    render(<TestComponent />);

    const inputElement = screen.getByTestId("InputField_INPUT");
    expect(refValue).toBe(inputElement);
  });

  it("(5) Should handle controlled focused state", () => {
    const setFocused = jest.fn();

    render(
      <InputField
        id="input"
        aria-label="input field"
        labelText="Test label"
        isFocused={true}
        setIsFocused={setFocused}
      />,
    );

    const inputElement = screen.getByTestId("InputField_INPUT");

    fireEvent.focus(inputElement);
    expect(setFocused).toHaveBeenCalledWith(true);

    fireEvent.blur(inputElement);
    expect(setFocused).toHaveBeenCalledWith(false);
  });

  it("(6) Should call onEnterPress when Enter key is pressed", () => {
    const handleEnterPress = jest.fn();

    render(
      <InputField
        id="input"
        aria-label="input field"
        onEnterPress={handleEnterPress}
      />,
    );

    const inputElement = screen.getByTestId("InputField_INPUT");
    fireEvent.keyDown(inputElement, { key: "a", code: "KeyA" });
    expect(handleEnterPress).not.toHaveBeenCalled();

    fireEvent.keyDown(inputElement, { key: "Enter", code: "Enter" });
    expect(handleEnterPress).toHaveBeenCalledTimes(1);
    expect(handleEnterPress).toHaveBeenCalledWith(
      expect.objectContaining({ key: "Enter" }),
    );
  });

  it("(7) Should call onChange with empty string when clear icon is clicked", async () => {
    const handleChange = jest.fn();

    render(
      <InputField
        id="input"
        aria-label="input field"
        value="Some text"
        isClearable={true}
        onChange={handleChange}
      />,
    );

    const input = screen.getByTestId("InputField_INPUT");

    input.focus();

    const clearIcon = await screen.findByTestId("Icons_CLEAR");
    fireEvent.click(clearIcon);

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({ value: "" }),
      }),
    );
  });

  it("(8) Should return early if onChange is undefined", async () => {
    render(
      <InputField
        id="input"
        aria-label="input field"
        value="Some text"
        isClearable={true}
      />,
    );

    const input = screen.getByTestId("InputField_INPUT");

    input.focus();

    const clearIcon = await screen.findByTestId("Icons_CLEAR");
    expect(() => fireEvent.click(clearIcon)).not.toThrow();
  });

  it("(9) Should show hintText and link it to the input", () => {
    render(
      <InputField
        id="input"
        aria-label="input field"
        labelText="Test label"
        hintText="This is a hint text"
        value="test"
      />,
    );

    expect(
      screen.getByRole("textbox", { name: "input field" }),
    ).toHaveAccessibleDescription("This is a hint text");
  });

  it("(10) Should not render hintText when not provided", () => {
    render(
      <InputField
        id="input"
        aria-label="input field"
        labelText="Test label"
        value="test"
      />,
    );

    const hintText = screen.queryByText("This is a hint text");
    expect(hintText).not.toBeInTheDocument();
  });

  it("(11) Should show the error state and mark the input as invalid", () => {
    render(
      <InputField
        id="input"
        aria-label="input field"
        labelText="Test label"
        value="test"
        isError={true}
        hintText="Error hint text"
      />,
    );

    const label = screen.getByText("Test label");
    const hintText = screen.getByText("Error hint text");

    expect(label).toHaveClass("error");
    expect(hintText).toHaveClass("error");
    expect(screen.getByRole("textbox", { name: "input field" })).toBeInvalid();
  });

  it("(12) Should not apply error class when error is false", () => {
    render(
      <InputField
        id="input"
        aria-label="input field"
        labelText="Test label"
        hintText="Hint text"
        value="test"
        isError={false}
      />,
    );

    const label = screen.getByText("Test label");
    const hintText = screen.getByText("Hint text");

    expect(label).not.toHaveClass("error");
    expect(hintText).not.toHaveClass("error");
  });

  it('(13) Should apply OTP styles only for variant="code"', () => {
    render(
      <InputField id="code" aria-label="Code input" value="1" variant="code" />,
    );

    expect(screen.getByTestId("InputField_INPUT")).toHaveClass("code");
    expect(screen.getByTestId("BaseField_MAIN")).toHaveClass("codeField");
  });

  it("(14) Should not apply OTP styles to the default variant", () => {
    render(<InputField id="default" aria-label="Default input" />);

    expect(screen.getByTestId("InputField_INPUT")).not.toHaveClass("code");
    expect(screen.getByTestId("BaseField_MAIN")).not.toHaveClass("codeField");
  });
});
