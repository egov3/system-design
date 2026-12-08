import { fireEvent, render, screen } from "@testing-library/react";

import { Dialog } from "~baseComponents";

import styles from "../../src/baseComponents/Dialog/Dialog.module.css";

describe("Dialog", () => {
  it("(1) Should render dialog with content and overlay by default", () => {
    render(
      <Dialog lang="ru">
        <p>Dialog content</p>
      </Dialog>,
    );

    expect(screen.getByTestId("Dialog_WRAPPER")).toBeInTheDocument();
    expect(screen.getByTestId("Dialog_BODY")).toHaveTextContent(
      "Dialog content",
    );
    expect(screen.getByTestId("Overlay_WRAP")).toBeInTheDocument();
    expect(screen.queryByTestId("Dialog_HEADER")).toBeNull();
    expect(screen.queryByTestId("Dialog_FOOTER")).toBeNull();
  });

  it("(2) Should render without overlay when isWithOverlay is false", () => {
    render(
      <Dialog lang="ru" isWithOverlay={false}>
        <p>Dialog content</p>
      </Dialog>,
    );

    expect(screen.queryByTestId("Overlay_WRAP")).toBeNull();
    expect(screen.getByTestId("Dialog_WRAPPER")).toBeInTheDocument();
  });

  it("(3) Should render header title and step without a close button", () => {
    render(
      <Dialog
        lang="ru"
        header={{
          stepText: "Раздел 1 из 1",
          title: "Dialog Header",
        }}
      >
        <p>Dialog content</p>
      </Dialog>,
    );

    expect(screen.getByTestId("Dialog_STEP")).toHaveTextContent(
      "Раздел 1 из 1",
    );
    expect(screen.getByTestId("Dialog_TITLE")).toHaveTextContent(
      "Dialog Header",
    );
    expect(screen.queryByTestId("DialogHeaderBtn_CLOSE")).toBeNull();
  });

  it("(4) Should call onClose when the close button is clicked", () => {
    const onClose = jest.fn();

    render(
      <Dialog lang="ru" onClose={onClose} header={{ title: "Title" }}>
        <p>Dialog content</p>
      </Dialog>,
    );

    fireEvent.click(screen.getByTestId("DialogHeaderBtn_CLOSE"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("(5) Should render footer buttons and call their handlers", () => {
    const onAdditional = jest.fn();
    const onSecondary = jest.fn();
    const onMain = jest.fn();

    render(
      <Dialog
        lang="ru"
        additionalButton={{
          text: "Contact Support",
          onClick: onAdditional,
          dataTestid: "Dialog_ADDITIONAL_BTN",
        }}
        footerButtons={[
          {
            text: "Cancel",
            onClick: onSecondary,
            variant: "secondary",
            dataTestid: "Dialog_SECONDARY_BTN",
          },
          {
            text: "Approve",
            onClick: onMain,
            dataTestid: "Dialog_MAIN_BTN",
          },
        ]}
      >
        <p>Dialog content</p>
      </Dialog>,
    );

    fireEvent.click(screen.getByTestId("Dialog_ADDITIONAL_BTN"));
    fireEvent.click(screen.getByTestId("Dialog_SECONDARY_BTN"));
    fireEvent.click(screen.getByTestId("Dialog_MAIN_BTN"));

    expect(onAdditional).toHaveBeenCalledTimes(1);
    expect(onSecondary).toHaveBeenCalledTimes(1);
    expect(onMain).toHaveBeenCalledTimes(1);
  });

  it("(6) Should render without dividers by default", () => {
    render(
      <Dialog
        lang="ru"
        header={{ title: "Title" }}
        footerButtons={[{ text: "Approve", onClick: () => {} }]}
      >
        <p>Dialog content</p>
      </Dialog>,
    );

    expect(screen.getByTestId("Dialog_HEADER")).not.toHaveClass(
      styles.headerDivider,
    );
    expect(screen.getByTestId("Dialog_FOOTER")).not.toHaveClass(
      styles.footerDivider,
    );
  });

  it("(7) Should render top and bottom dividers", () => {
    render(
      <Dialog
        lang="ru"
        isDividerTop={true}
        isDividerBottom={true}
        header={{ title: "Title" }}
        footerButtons={[{ text: "Approve", onClick: () => {} }]}
      >
        <p>Dialog content</p>
      </Dialog>,
    );

    expect(screen.getByTestId("Dialog_HEADER")).toHaveClass(
      styles.headerDivider,
    );
    expect(screen.getByTestId("Dialog_FOOTER")).toHaveClass(
      styles.footerDivider,
    );
  });

  it("(8) Should disable the open animation when isAnimated is false", () => {
    render(
      <Dialog lang="ru" isAnimated={false}>
        <p>Dialog content</p>
      </Dialog>,
    );

    expect(screen.getByTestId("Dialog_WRAPPER")).toHaveClass(
      styles.noAnimation,
    );
  });
});
