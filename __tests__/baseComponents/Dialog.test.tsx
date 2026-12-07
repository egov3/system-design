import { render, screen } from "@testing-library/react";

import { Dialog } from "../../src/baseComponents/Dialog";

describe("Dialog", () => {
  it("(1) Should render dialog with default props", () => {
    render(
      <Dialog lang="ru">
        <p>Dialog content</p>
      </Dialog>,
    );

    expect(screen.getByTestId("Dialog_WRAPPER")).toBeInTheDocument();
    expect(screen.getByTestId("Dialog_BODY")).toHaveTextContent(
      "Dialog content",
    );
    expect(screen.queryByTestId("Dialog_HEADER")).toBeNull();
    expect(screen.queryByTestId("Dialog_FOOTER")).toBeNull();
    expect(screen.getByTestId("Overlay_WRAP")).toBeInTheDocument();
  });
});
