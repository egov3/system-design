import { fireEvent, render, screen } from "@testing-library/react";

import type { IStatusStepItem } from "~interfaces/StatusStepper";

import { StatusStepsBlock } from "~components";

const mockDefaultSteps: IStatusStepItem[] = [
  {
    id: "sent",
    state: "default",
    title: "Заполнение данных",
  },
  {
    id: "response",
    state: "default",
    title: "Обработка запроса",
  },
  {
    id: "result",
    state: "default",
    title: "Результат услуги",
  },
];
const mockOnClick = jest.fn();
const mockButton = {
  onClick: mockOnClick,
  label: "Заказать услугу",
  ariaLabel: "Заказать услугу",
};

describe("StatusStepsBlock", () => {
  it("(1)  Should render the StatusStepsBlock component and display the button when the button prop is provided", () => {
    render(
      <StatusStepsBlock
        steps={mockDefaultSteps}
        title="Steps"
        button={mockButton}
      />,
    );
    const wrapper = screen.getByTestId("StatusStepsBlock_WRAPPER");
    const buttonWrapper = screen.getByTestId("StatusStepsBlock_BUTTON_WRAPPER");
    expect(wrapper).toContainElement(buttonWrapper);

    expect(wrapper).toBeInTheDocument();
    expect(buttonWrapper).toBeInTheDocument();
    expect(buttonWrapper).toHaveClass("orderServiceBtnWrapper");
    const btn = screen.getByTestId("StatusStepsBlock_BUTTON");
    expect(btn).toBeInTheDocument();
    fireEvent.click(btn);
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });
  it("(2) Should apply the correct CSS classes for the mobile layout when both isSmall and isMobile props are true", () => {
    render(
      <StatusStepsBlock
        steps={mockDefaultSteps}
        title="Steps"
        isSmall={true}
        isMobile={true}
        button={mockButton}
      />,
    );
    const wrapper = screen.getByTestId("StatusStepsBlock_WRAPPER");
    const buttonWrapper = screen.getByTestId("StatusStepsBlock_BUTTON_WRAPPER");
    expect(wrapper).not.toContainElement(buttonWrapper);

    expect(screen.getByTestId("StatusStepsBlock_STEPPER")).toHaveClass(
      "isSmallStatusWrapper",
    );
    expect(wrapper).toHaveClass("mobileStatusWrapper");
    expect(buttonWrapper).toHaveClass("isMobileBtn");
  });
});
