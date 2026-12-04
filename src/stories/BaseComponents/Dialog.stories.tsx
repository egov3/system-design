import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { fn } from "storybook/test";

import { Button, Checkbox, Dialog, Typography } from "~baseComponents";

type DialogProps = React.ComponentProps<typeof Dialog>;

const DialogWithState: React.FC<DialogProps> = (args) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <Button
        aria-label="Открыть диалог"
        onClick={() => {
          setIsOpen(true);
        }}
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

const CheckboxList = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {[
        "Повышенная температура",
        "Боли",
        "Затруднение дыхания",
        "Кашель",
        "Слабость",
        "Головная боль",
        "Тошнота",
        "Озноб",
      ].map((label) => (
        <Checkbox
          key={label}
          label={label}
          checked={Boolean(checked[label])}
          setChecked={(value) =>
            setChecked((prev) => ({ ...prev, [label]: value }))
          }
        />
      ))}
    </div>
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
    children: (
      <Typography tag="p" fontClass="body2Regular">
        Dialog content
      </Typography>
    ),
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
    isAnimated: { control: "boolean" },
  },
  render: (args) => <DialogWithState {...args} />,
};

export default meta;

type Story = StoryObj<typeof Dialog>;

export const Default: Story = {};

export const WithStep: Story = {
  args: {
    header: {
      stepText: "Раздел 1 из 1",
      title: "Dialog Header",
    },
  },
};

export const WithoutFooter: Story = {
  args: {
    additionalButton: undefined,
    footerButtons: undefined,
  },
};

export const LongTitle: Story = {
  args: {
    header: {
      stepText: "Раздел 1 из 1",
      title:
        "Dialog header can wrap onto multiple lines and is displayed in full",
    },
  },
};

export const WithScrollableContent: Story = {
  args: {
    isDividerTop: true,
    isDividerBottom: true,
    header: {
      title: "Что вас беспокоит?",
    },
    children: <CheckboxList />,
    isContentScroll: true,
  },
};

export const WithoutOverlay: Story = {
  args: {
    isWithOverlay: false,
  },
};
