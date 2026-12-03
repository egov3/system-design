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
    expect(wrapper).not.toHaveClass("mobileStepCard");
    expect(wrapper).not.toHaveClass("plain");
    expect(wrapper).toHaveTextContent("Шаг 1");
  });

  it("(2) Should apply mobileStepCard and custom className for mobile variant", () => {
    render(
      <ServiceStepCard variant="mobile" className="customCard">
        <span>Мобильный шаг</span>
      </ServiceStepCard>,
    );

    const wrapper = screen.getByTestId("ServiceStepCard_WRAPPER");
    expect(wrapper).toHaveClass("mobileStepCard", "customCard");
    expect(wrapper).not.toHaveClass("plain");
    expect(wrapper).not.toHaveClass("stepContent");
    expect(wrapper).toHaveTextContent("Мобильный шаг");
  });

  it("(3) Should apply only plain class for mobilePlain variant", () => {
    render(
      <ServiceStepCard variant="mobilePlain">
        <span>Пустое состояние</span>
      </ServiceStepCard>,
    );

    const wrapper = screen.getByTestId("ServiceStepCard_WRAPPER");
    expect(wrapper).toHaveClass("plain");
    expect(wrapper).not.toHaveClass("mobileStepCard");
    expect(wrapper).not.toHaveClass("stepContent");
  });
});
