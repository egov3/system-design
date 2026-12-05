import { render, screen } from "@testing-library/react";

import { StepMessage } from "~baseComponents";

describe("StepMessage", () => {
  it("(1) Should render the illustration, text and button in order", () => {
    render(
      <StepMessage
        illustration={<svg data-testid="ILLUSTRATION" />}
        button={<button type="button">Повторить</button>}
      >
        <span>Текст</span>
      </StepMessage>,
    );

    const wrapper = screen.getByTestId("StepMessage_WRAPPER");
    expect(wrapper.children).toHaveLength(3);
    expect(wrapper.firstChild).toBe(screen.getByTestId("ILLUSTRATION"));
    expect(wrapper.lastChild).toBe(screen.getByRole("button"));
  });

  it("(2) Should add the mobile class only with isMobile", () => {
    const { rerender } = render(
      <StepMessage illustration={<svg />}>
        <span>Текст</span>
      </StepMessage>,
    );

    const wrapper = screen.getByTestId("StepMessage_WRAPPER");
    expect(wrapper).not.toHaveClass("mobile");

    rerender(
      <StepMessage illustration={<svg />} isMobile={true}>
        <span>Текст</span>
      </StepMessage>,
    );

    expect(wrapper).toHaveClass("mobile");
  });
});
