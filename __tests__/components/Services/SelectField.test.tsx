import { fireEvent, render, screen } from "@testing-library/react";

import type { ILangProps } from "~interfaces/common";

import { SelectField } from "~components";

const lang: ILangProps["lang"] = "ru";

const createProps = () => ({
  lang,
  label: "Регион*",
  title: "Выберите регион",
  name: "region",
  options: [
    { value: "71", label: "Астана" },
    { value: "75", label: "Алматы" },
  ],
  selected: "71",
  onConfirm: jest.fn(),
});

describe("SelectField", () => {
  it("(1) Should show the selected label, confirm a new option and close", () => {
    const props = createProps();
    render(<SelectField {...props} />);
    expect(screen.getByTestId("SelectBoxModal_VALUE")).toHaveTextContent(
      "Астана",
    );
    fireEvent.click(screen.getByRole("button", { name: "Регион* Астана" }));
    fireEvent.click(screen.getByRole("radio", { name: "Алматы" }));
    fireEvent.click(screen.getByRole("button", { name: "Выбрать" }));
    expect(props.onConfirm).toHaveBeenCalledWith("75");
    expect(screen.queryByTestId("SelectFieldModal_MODAL")).toBeNull();
  });
  it("(2) Should close without confirming", () => {
    const props = createProps();
    render(<SelectField {...props} />);
    fireEvent.click(screen.getByRole("button", { name: "Регион* Астана" }));
    fireEvent.click(screen.getByRole("button", { name: "Закрыть" }));
    expect(screen.queryByTestId("SelectFieldModal_MODAL")).toBeNull();
    expect(props.onConfirm).not.toHaveBeenCalled();
  });
  it("(3) Should not open the list when disabled", () => {
    render(<SelectField {...createProps()} isDisabled={true} />);
    const field = screen.getByRole("button", { name: "Регион* Астана" });
    expect(field).toBeDisabled();
    fireEvent.click(field);
    expect(screen.queryByTestId("SelectFieldModal_MODAL")).toBeNull();
  });
  it("(4) Should show the error text and link it to the field", () => {
    render(
      <SelectField
        {...createProps()}
        isError={true}
        hintText="Выберите регион"
      />,
    );
    expect(
      screen.getByRole("button", { name: "Регион* Астана" }),
    ).toHaveAccessibleDescription("Выберите регион");
    expect(screen.getByTestId("SelectBoxModal_LABEL")).toHaveClass(
      "errorLabel",
    );
  });
});
