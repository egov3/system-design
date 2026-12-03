import { fireEvent, render, screen } from "@testing-library/react";

import { EmptyState } from "~components";

describe("EmptyState", () => {
  it("(1) Should render description, icon, and omit button without handler", () => {
    const { rerender } = render(<EmptyState description="Пусто" />);
    const { getByTestId, queryByTestId } = screen;

    const wrapper = getByTestId("EmptyState_WRAPPER");
    expect(wrapper).toHaveClass("emptyWrapper");
    expect(wrapper).not.toHaveClass("mobileWrapper");
    expect(getByTestId("EmptyState_DESCRIPTION")).toHaveTextContent("Пусто");
    expect(getByTestId("EmptyState_ICON")).toBeInTheDocument();
    expect(getByTestId("EmptyState_ICON_WRAPPER")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(queryByTestId("EmptyState_BUTTON")).not.toBeInTheDocument();

    rerender(<EmptyState description="Пусто" buttonText="Обновить" />);
    expect(queryByTestId("EmptyState_BUTTON")).not.toBeInTheDocument();
  });

  it("(2) Should call button action on click", () => {
    const onClick = jest.fn();
    render(
      <EmptyState description="Нет" buttonText="Ок" onButtonClick={onClick} />,
    );

    fireEvent.click(screen.getByTestId("EmptyState_BUTTON"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("(3) Should apply mobileWrapper and custom className", () => {
    render(
      <EmptyState description="Пусто" isMobile={true} className="custom" />,
    );

    const wrapper = screen.getByTestId("EmptyState_WRAPPER");
    expect(wrapper).toHaveClass("emptyWrapper", "mobileWrapper", "custom");
  });
});
