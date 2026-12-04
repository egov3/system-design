import { render, screen } from "@testing-library/react";

import { Dialog } from "~baseComponents";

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

  it("(2) Should render dialog without overlay when isWithOverlay is false", () => {
    render(
      <Dialog lang="ru" isWithOverlay={false}>
        <p>Dialog content</p>
      </Dialog>,
    );

    expect(screen.queryByTestId("Overlay_WRAP")).toBeNull();
    expect(screen.getByTestId("Dialog_WRAPPER")).toBeInTheDocument();
  });

  it("(3) Should not render the close button without onClose", () => {
    render(
      <Dialog lang="ru" header={{ title: "Dialog Title" }}>
        <p>Dialog content</p>
      </Dialog>,
    );

    expect(screen.queryByTestId("DialogHeaderBtn_CLOSE")).toBeNull();
  });
});
