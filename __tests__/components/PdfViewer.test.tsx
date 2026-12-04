import type { ReactNode } from "react";

import { fireEvent, render, screen } from "@testing-library/react";

import { PdfViewer } from "../../src/components/PdfViewer";

jest.mock("react-pdf", () => ({
  Document: ({
    children,
    onLoadSuccess,
  }: {
    children: ReactNode;
    onLoadSuccess: (result: { numPages: number }) => void;
  }) => (
    <div>
      <button onClick={() => onLoadSuccess({ numPages: 2 })}>Load PDF</button>
      {children}
    </div>
  ),
  Page: ({
    pageNumber,
    width,
    onRenderSuccess,
  }: {
    pageNumber: number;
    width: number;
    onRenderSuccess?: () => void;
  }) => (
    <button
      aria-label={`Page ${pageNumber}`}
      data-width={width}
      onClick={onRenderSuccess}
    />
  ),
}));

describe("PdfViewer", () => {
  it("(1) Should render every page at the supplied width", () => {
    render(
      <PdfViewer
        fileUrl="blob:request"
        pageWidth={320}
        onLoadSuccess={jest.fn()}
      />,
    );

    expect(screen.queryByRole("button", { name: "Page 1" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Load PDF" }));

    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute(
      "data-width",
      "320",
    );
    expect(screen.getByRole("button", { name: "Page 2" })).toBeInTheDocument();
  });

  it("(2) Should report loading only after the first page renders", () => {
    const onLoadSuccess = jest.fn();
    render(
      <PdfViewer
        fileUrl="blob:request"
        pageWidth={320}
        onLoadSuccess={onLoadSuccess}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Load PDF" }));

    fireEvent.click(screen.getByRole("button", { name: "Page 2" }));
    expect(onLoadSuccess).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Page 1" }));
    expect(onLoadSuccess).toHaveBeenCalledTimes(1);
  });
});
