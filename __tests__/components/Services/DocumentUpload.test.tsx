import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import { DocumentUpload } from "~components";
import { DOCUMENT_UPLOAD_TEXT } from "~constants/mock/DocumentUpload";

describe("DocumentUpload", () => {
  it("(1) Should render the texts and pass the selected file", async () => {
    const onSelect = jest.fn();
    const file = new File(["content"], DOCUMENT_UPLOAD_TEXT.FILE_NAME, {
      type: "application/pdf",
    });
    const { container } = render(
      <DocumentUpload
        lang="ru"
        description={DOCUMENT_UPLOAD_TEXT.DESCRIPTION}
        hint={DOCUMENT_UPLOAD_TEXT.HINT}
        label={DOCUMENT_UPLOAD_TEXT.LABEL}
        files={[]}
        onSelect={onSelect}
        onRemove={jest.fn()}
      />,
    );

    expect(screen.getByTestId("DocumentUpload_DESCRIPTION")).toHaveTextContent(
      DOCUMENT_UPLOAD_TEXT.DESCRIPTION,
    );
    expect(screen.getByTestId("DocumentUpload_HINT")).toHaveTextContent(
      DOCUMENT_UPLOAD_TEXT.HINT,
    );

    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [file] },
    });

    await waitFor(() => {
      expect(onSelect).toHaveBeenCalledWith([file]);
    });
  });
});
