import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { pdfjs } from "react-pdf";
import { fn } from "storybook/test";

import { PdfViewer } from "~components";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const meta = {
  title: "Components/PdfViewer",
  component: PdfViewer,
  args: {
    fileUrl: "/pdf-viewer-sample.pdf",
    pageWidth: 360,
    onLoadSuccess: fn(),
  },
} satisfies Meta<typeof PdfViewer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
