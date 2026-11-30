import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { fn } from "storybook/test";

import type { IUploadedFile } from "src/components/Services/FileForUpload";

import { DocumentUpload } from "~components";
import { DOCUMENT_UPLOAD_TEXT } from "~constants/mock/DocumentUpload";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/DocumentUpload",
  component: DocumentUpload,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
    files: { table: { disable: true } },
  },
  args: {
    lang: "ru",
    description: DOCUMENT_UPLOAD_TEXT.DESCRIPTION,
    hint: DOCUMENT_UPLOAD_TEXT.HINT,
    label: DOCUMENT_UPLOAD_TEXT.LABEL,
    accept: ".pdf",
    files: [],
    onSelect: fn(),
    onRemove: fn(),
  },
  render: (args) => {
    const [files, setFiles] = useState<IUploadedFile[]>([]);

    return (
      <CardWrapperItem>
        <DocumentUpload
          {...args}
          files={files}
          onSelect={(selected) => {
            setFiles(
              selected.map((file) => ({
                id: file.name,
                fileId: file.name,
                file,
                isLoading: false,
                isError: false,
              })),
            );
          }}
          onRemove={() => {
            setFiles([]);
          }}
        />
      </CardWrapperItem>
    );
  },
} satisfies Meta<typeof DocumentUpload>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { isDisabled: true },
};
