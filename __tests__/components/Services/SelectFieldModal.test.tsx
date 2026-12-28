import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import { SelectFieldModal } from "~components";

const defaultProps = {
  lang: "ru" as const,
  title: "Title",
  name: "field",
  options: [
    { value: "1", label: "First" },
    { value: "2", label: "Second" },
  ],
  selected: "",
  onConfirm: jest.fn(),
  onClose: jest.fn(),
};

describe("SelectFieldModal", () => {
  it("(1) Should keep pending selection and confirm it with the chosen value", () => {
    render(<SelectFieldModal {...defaultProps} />);
    const confirmBtn = screen.getByTestId("SelectFieldModal_CONFIRM_BTN");
    expect(confirmBtn).toBeDisabled();
    expect(confirmBtn).toHaveTextContent("Выбрать");

    fireEvent.click(screen.getAllByTestId("RadioGroupItem_INPUT")[1]);
    fireEvent.click(confirmBtn);
    expect(defaultProps.onConfirm).toHaveBeenCalledWith("2");
  });

  it("(2) Should disable confirm while the selected option is hidden by search", async () => {
    render(<SelectFieldModal {...defaultProps} isWithSearch={true} />);
    const confirmBtn = screen.getByTestId("SelectFieldModal_CONFIRM_BTN");
    fireEvent.click(screen.getAllByTestId("RadioGroupItem_INPUT")[1]);
    expect(confirmBtn).toBeEnabled();

    fireEvent.change(screen.getByTestId("SearchBar_INPUT"), {
      target: { value: "zzz" },
    });
    await screen.findByTestId("EmptyState_DESCRIPTION");
    expect(confirmBtn).toBeDisabled();

    fireEvent.click(screen.getByTestId("SearchBar_CLEAR_BUTTON"));
    await waitFor(() => expect(confirmBtn).toBeEnabled());
  });

  it("(3) Should show default empty text, custom label and restore options on clear", async () => {
    render(
      <SelectFieldModal
        {...defaultProps}
        isWithSearch={true}
        isFixedHeight={true}
        confirmLabel="Custom"
      />,
    );
    expect(
      screen.getByTestId("SelectFieldModal_CONFIRM_BTN"),
    ).toHaveTextContent("Custom");

    fireEvent.change(screen.getByTestId("SearchBar_INPUT"), {
      target: { value: "zzz" },
    });
    expect(
      await screen.findByText("Отсутствуют результаты для выбора"),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("SearchBar_CLEAR_BUTTON"));
    await waitFor(() =>
      expect(screen.getAllByTestId("RadioGroupItem_TEXT")).toHaveLength(2),
    );
  });

  it("(4) Should open a small sheet for a short list and a large one from 10 options", () => {
    const { rerender } = render(
      <SelectFieldModal {...defaultProps} isMobile={true} />,
    );
    const sheet = screen.getByRole("dialog", { name: "Title" });
    expect(sheet).toHaveClass("smallVariant");
    expect(screen.getByRole("button", { name: "Закрыть" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Выбрать" })).toBeDisabled();

    rerender(
      <SelectFieldModal
        {...defaultProps}
        isMobile={true}
        options={Array.from({ length: 10 }, (_, index) => ({
          value: String(index),
          label: `Option ${index}`,
        }))}
      />,
    );
    expect(sheet).toHaveClass("largeVariant");
  });
});
