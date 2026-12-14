import { render, screen } from "@testing-library/react";

import { StatusStepsBlock } from "~components";
import { IStatusStepItem } from "~interfaces/StatusStepper";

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

const mockButton = {
  onClick: jest.fn(),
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
    expect(screen.getByTestId("StatusStepsBlock_WRAPPER")).toBeInTheDocument();
    expect(screen.getByTestId("StatusStepsBlock_BUTTON_WRAPPER")).toHaveClass(
      "orderServiceBtnWrapper",
    );
    expect(screen.getByTestId("StatusStepsBlock_BUTTON")).toBeInTheDocument();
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
    expect(screen.getByTestId("StatusStepsBlock_STEPPER")).toHaveClass(
      "isSmallStatusWrapper",
    );
    expect(screen.getByTestId("StatusStepsBlock_WRAPPER")).toHaveClass(
      "mobileStatusWrapper",
    );
    expect(screen.getByTestId("StatusStepsBlock_BUTTON_WRAPPER")).toHaveClass(
      "isMobileBtn",
    );
  });
});
