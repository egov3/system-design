import { render, screen } from "@testing-library/react";

import { StepsLabel } from "~components";

describe("StepsLabel", () => {
  it("(1) Should render subtitles2 by default and caption1Medium when isMobile is true", () => {
    const { rerender } = render(<StepsLabel label="Сведения о заявителе" />);

    expect(screen.getByTestId("StepsLabel_TITLE")).toHaveClass("subtitles2");

    rerender(<StepsLabel isMobile={true} label="Сведения о заявителе" />);

    expect(screen.getByTestId("StepsLabel_TITLE")).toHaveClass(
      "caption1Medium",
    );
  });
});
