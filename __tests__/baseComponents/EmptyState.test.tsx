import { fireEvent, render, screen } from "@testing-library/react";

import { EmptyState } from "~baseComponents";

describe("EmptyState", () => {
  it("(1) Should render description, icon, and trigger button click", () => {
    const onClick = jest.fn();
    render(
      <EmptyState description="Нет" buttonText="Ок" onButtonClick={onClick} />,
    );

    const { getByTestId } = screen;
    expect(getByTestId("EmptyState_DESCRIPTION")).toHaveTextContent("Нет");
    expect(getByTestId("EmptyState_ICON")).toBeInTheDocument();
    const iconWrap = getByTestId("EmptyState_ICON_WRAPPER");
    expect(iconWrap).toHaveAttribute("aria-hidden", "true");
    fireEvent.click(getByTestId("EmptyState_BUTTON"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("(2) Should support custom icon, mobile mode, className, and omit button", () => {
    render(
      <EmptyState
        description="Пусто"
        icon={<svg data-testid="CUSTOM_ICON" />}
        buttonText="Ок"
        isMobile={true}
        className="custom"
      />,
    );

    expect(screen.getByTestId("CUSTOM_ICON")).toBeInTheDocument();
    expect(screen.queryByTestId("EmptyState_ICON")).not.toBeInTheDocument();
    expect(screen.queryByTestId("EmptyState_BUTTON")).not.toBeInTheDocument();
    expect(screen.getByTestId("EmptyState_WRAPPER")).toHaveClass("custom");
  });
});
