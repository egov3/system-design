import { render, screen } from "@testing-library/react";

import { ServiceStepsContainer } from "~components";

describe("ServiceStepsContainer", () => {
  it("(1) Should render title, children, and custom className", () => {
    render(
      <ServiceStepsContainer title="Услуга P7.04" className="customWrapper">
        <span>Контент шага</span>
      </ServiceStepsContainer>,
    );

    const wrapper = screen.getByTestId("ServiceStepsContainer_WRAPPER");
    const title = screen.getByTestId("ServiceStepsContainer_TITLE");
    expect(wrapper).toHaveClass("container", "customWrapper");
    expect(title.tagName).toBe("H1");
    expect(title).toHaveTextContent("Услуга P7.04");
    expect(screen.getByTestId("ServiceStepsContainer_BODY")).toHaveTextContent(
      "Контент шага",
    );
  });

  it("(2) Should omit title element when title is omitted or whitespace-only", () => {
    const { rerender } = render(
      <ServiceStepsContainer>
        <span>Без заголовка</span>
      </ServiceStepsContainer>,
    );

    expect(
      screen.queryByTestId("ServiceStepsContainer_TITLE"),
    ).not.toBeInTheDocument();
    expect(screen.getByTestId("ServiceStepsContainer_BODY")).toHaveTextContent(
      "Без заголовка",
    );

    rerender(
      <ServiceStepsContainer title="   ">
        <span>Пробельный заголовок</span>
      </ServiceStepsContainer>,
    );

    expect(
      screen.queryByTestId("ServiceStepsContainer_TITLE"),
    ).not.toBeInTheDocument();
  });
});
