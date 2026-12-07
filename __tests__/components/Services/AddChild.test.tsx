import { fireEvent, render, screen } from "@testing-library/react";

import { AddChild } from "~components";

const props = {
  lang: "ru" as const,
  isChildListEmpty: false,
  description: "Нет ребёнка",
  buttonText: "Добавить",
  confirm: {
    title: "Подтверждение",
    description: "Переход",
    confirmText: "Перейти",
    cancelText: "Отмена",
  },
};

describe("AddChild", () => {
  it("(1) Should open ScreenMessage, confirm, and cancel on desktop", () => {
    const onConfirm = jest.fn();
    render(<AddChild {...props} onConfirm={onConfirm} />);
    const { getByTestId, queryByTestId } = screen;
    expect(getByTestId("AddChild_DESCRIPTION")).toHaveTextContent(
      "Нет ребёнка",
    );
    expect(queryByTestId("ScreenMessage_WRAPPER")).not.toBeInTheDocument();
    fireEvent.click(getByTestId("AddChild_BUTTON"));
    expect(getByTestId("ScreenMessage_WRAPPER")).toBeInTheDocument();
    fireEvent.click(getByTestId("AddChild_CONFIRM_BTN"));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(queryByTestId("ScreenMessage_WRAPPER")).not.toBeInTheDocument();
    fireEvent.click(getByTestId("AddChild_BUTTON"));
    fireEvent.click(getByTestId("AddChild_CANCEL_BTN"));
    expect(queryByTestId("ScreenMessage_WRAPPER")).not.toBeInTheDocument();
  });

  it("(2) Should render EmptyState and open BottomSheet on mobile", () => {
    const fn = jest.fn();
    const { rerender } = render(
      <AddChild {...props} isChildListEmpty={true} onConfirm={fn} />,
    );
    const { getByTestId, queryByTestId } = screen;
    expect(getByTestId("EmptyState_WRAPPER")).toBeInTheDocument();
    fireEvent.click(getByTestId("EmptyState_BUTTON"));
    expect(getByTestId("ScreenMessage_WRAPPER")).toBeInTheDocument();
    rerender(
      <AddChild {...props} isMobile={true} className="custom" onConfirm={fn} />,
    );
    expect(getByTestId("AddChild_WRAPPER")).toHaveClass("custom");
    expect(getByTestId("BottomSheet_WRAPPER")).toBeInTheDocument();
    fireEvent.click(getByTestId("AddChild_CANCEL_BTN"));
    expect(fn).not.toHaveBeenCalled();
    expect(queryByTestId("BottomSheet_WRAPPER")).not.toBeInTheDocument();
    fireEvent.click(getByTestId("AddChild_BUTTON"));
    fireEvent.click(getByTestId("AddChild_CONFIRM_BTN"));
    expect(fn).toHaveBeenCalledTimes(1);
    expect(queryByTestId("BottomSheet_WRAPPER")).not.toBeInTheDocument();
  });
});
