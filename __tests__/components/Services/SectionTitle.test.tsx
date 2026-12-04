import { render, screen } from "@testing-library/react";

import { SectionTitle } from "~components";

describe("SectionTitle", () => {
  it("(1) Should render subtitles2 by default and caption1Medium when isMobile is true", () => {
    const { rerender } = render(<SectionTitle label="Сведения о заявителе" />);
    expect(screen.getByTestId("SectionTitle_TEXT")).toHaveClass("subtitles2");
    rerender(<SectionTitle isMobile={true} label="Сведения о заявителе" />);
    expect(screen.getByTestId("SectionTitle_TEXT")).toHaveClass(
      "caption1Medium",
    );
  });
});
