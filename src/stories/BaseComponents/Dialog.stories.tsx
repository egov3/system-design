import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { Dialog } from "../../baseComponents/Dialog";

const meta: Meta<typeof Dialog> = {
  title: "BaseComponents/Dialog",
  component: Dialog,
  parameters: {
    layout: "centered",
    docs: {
      story: {
        inline: false,
        iframeHeight: 320,
      },
    },
  },
  args: {
    lang: "ru",
    header: { title: "Dialog Header" },
    onClose: () => {},
  },
};

export default meta;

type Story = StoryObj<typeof Dialog>;

export const Default: Story = {};
