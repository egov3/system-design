import { render, screen } from "@testing-library/react";

import { ServiceStepCard } from "~components";

describe("ServiceStepCard", () => {
  it("(1) Should render children with desktop stepContent class by default", () => {
    render(
      <ServiceStepCard>
        <span>Шаг 1</span>
      </ServiceStepCard>,
    );

    const wrapper = screen.getByTestId("ServiceStepCard_WRAPPER");
    expect(wrapper).toHaveClass("stepContent");
    expect(wrapper).not.toHaveClass("mobileStepCard", "plain");
    expect(wrapper).toHaveTextContent("Шаг 1");
  });

  it("(2) Should apply mobileStepCard and custom className when isMobile is true", () => {
    render(
      <ServiceStepCard isMobile className="customCard">
        <span>Мобильный шаг</span>
      </ServiceStepCard>,
    );

    const wrapper = screen.getByTestId("ServiceStepCard_WRAPPER");
    expect(wrapper).toHaveClass("mobileStepCard", "customCard");
    expect(wrapper).not.toHaveClass("plain");
    expect(wrapper).toHaveTextContent("Мобильный шаг");
  });

  it("(3) Should apply plain class when isMobile and isPlain are true", () => {
    render(
      <ServiceStepCard isMobile isPlain>
        <span>Пустое состояние</span>
      </ServiceStepCard>,
    );

    const wrapper = screen.getByTestId("ServiceStepCard_WRAPPER");
    expect(wrapper).toHaveClass("mobileStepCard", "plain");
  });
});
