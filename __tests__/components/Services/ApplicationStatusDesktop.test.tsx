import { fireEvent, render, screen } from "@testing-library/react";

import { ApplicationStatusDesktop } from "~components";

describe("ApplicationStatusDesktop", () => {
  const props = {
    accordionTitle: "Детали заявки",
    heading: "Заявка отправлена",
    items: [{ id: "number", label: "Номер заявки", value: "123" }],
    isOpen: true,
    onToggle: jest.fn(),
    reportError: {
      description: "Нашли ошибку?",
      label: "Сообщить об ошибке",
      ariaLabel: "Сообщить об ошибке",
      onClick: jest.fn(),
    },
  };

  it("(1) Should show desktop details and forward actions", () => {
    render(<ApplicationStatusDesktop {...props} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      props.heading,
    );
    expect(screen.getByText("123")).toBeInTheDocument();
    expect(
      screen.getByTestId("ApplicationStatusDesktop_ERROR_WRAPPER"),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("Accordion_BUTTON"));
    fireEvent.click(
      screen.getByTestId("ApplicationStatusDesktop_ERROR_BUTTON"),
    );
    expect(props.onToggle).toHaveBeenCalledWith(false);
    expect(props.reportError.onClick).toHaveBeenCalledTimes(1);
  });
});
