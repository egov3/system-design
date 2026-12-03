import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { fn } from "storybook/test";

import { Button } from "~baseComponents";

import { Dialog } from "../../baseComponents/Dialog";

type DialogProps = React.ComponentProps<typeof Dialog>;

const DialogWithState: React.FC<DialogProps> = (args) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <Button
        aria-label="Открыть диалог"
        onClick={() => setIsOpen(true)}
        size="small"
        variant="tinted"
      >
        Открыть диалог
      </Button>
      {isOpen && (
        <Dialog
          {...args}
          onClose={() => {
            setIsOpen(false);
          }}
        />
      )}
    </>
  );
};

const meta: Meta<typeof Dialog> = {
  title: "BaseComponents/Dialog",
  component: Dialog,
  parameters: {
    layout: "centered",
    docs: {
      story: {
        inline: false,
        iframeHeight: 640,
      },
    },
  },
  args: {
    lang: "ru",
    size: "S",
    isDividerTop: false,
    isDividerBottom: true,
    isContentScroll: true,
    isWithOverlay: true,
    header: { title: "Dialog Header" },
    children: <div style={{ padding: "16px 0" }}>Dialog content</div>,
    additionalButton: { text: "Contact Support", onClick: fn() },
    footerButtons: [
      { text: "Cancel", onClick: fn(), variant: "secondary" },
      { text: "Approve", onClick: fn() },
    ],
  },
  argTypes: {
    children: { control: false },
    size: { control: "select", options: ["S", "M", "L"] },
    isDividerTop: { control: "boolean" },
    isDividerBottom: { control: "boolean" },
    isContentScroll: { control: "boolean" },
    isWithOverlay: { control: "boolean" },
  },
  render: (args) => <DialogWithState {...args} />,
};

export default meta;

type Story = StoryObj<typeof Dialog>;

export const Default: Story = {};
