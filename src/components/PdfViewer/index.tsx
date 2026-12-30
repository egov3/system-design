import { useState } from "react";
import { Document, Page, pdfjs as reactPdfJs } from "react-pdf";

export const pdfjs = reactPdfJs;

export interface IPdfViewerProps {
  fileUrl: string;
  pageWidth: number;
  onLoadSuccess: () => void;
}

export const PdfViewer = ({
  fileUrl,
  pageWidth,
  onLoadSuccess,
}: IPdfViewerProps) => {
  const [numPages, setNumPages] = useState(0);

  return (
    <Document
      file={fileUrl}
      loading={null}
      onLoadSuccess={({ numPages }) => setNumPages(numPages)}
    >
      {Array.from({ length: numPages }, (_, index) => (
        <Page
          key={index}
          pageNumber={index + 1}
          loading={null}
          onRenderSuccess={index === 0 ? onLoadSuccess : undefined}
          width={pageWidth}
          renderTextLayer={false}
          renderAnnotationLayer={false}
        />
      ))}
    </Document>
  );
};
