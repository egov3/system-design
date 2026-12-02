import { fireEvent, render, screen } from "@testing-library/react";

import { MobileDocumentViewer } from "~components";

describe("MobileDocumentViewer", () => {
  const props = {
    title: "Документ заявки №101000000004945",
    backLabel: "Вернуться",
    onBack: jest.fn(),
    isLoading: false,
    children: <div data-testid="Document_CONTENT">PDF</div>,
  };

  it("(1) Should render the document and a semantic title", () => {
    render(<MobileDocumentViewer {...props} />);
    expect(screen.getByRole("heading")).toHaveTextContent(props.title);
    expect(screen.getByTestId("Document_CONTENT")).toBeInTheDocument();
    expect(screen.getByTestId("MobileDocumentViewer_BODY")).toHaveAttribute(
      "aria-busy",
      "false",
    );
    expect(screen.queryByTestId("MobileDocumentViewer_SHARE_BTN")).toBeNull();
  });

  it("(2) Should call the back and share actions", () => {
    const share = { label: "Поделиться", onClick: jest.fn() };
    render(<MobileDocumentViewer {...props} share={share} />);
    fireEvent.click(screen.getByRole("button", { name: props.backLabel }));
    fireEvent.click(screen.getByRole("button", { name: share.label }));
    expect(props.onBack).toHaveBeenCalledTimes(1);
    expect(share.onClick).toHaveBeenCalledTimes(1);
  });

  it("(3) Should show the loader over the document", () => {
    render(<MobileDocumentViewer {...props} isLoading />);
    expect(screen.getByTestId("MobileDocumentViewer_BODY")).toHaveAttribute(
      "aria-busy",
      "true",
    );
    expect(
      screen.getByTestId("MobileDocumentViewer_LOADING"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("Document_CONTENT")).toBeInTheDocument();
  });
});
