import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { PaymentCheckFailure } from "~components";

const meta = {
  title: "Components/PaymentCheckFailure",
  component: PaymentCheckFailure,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { lang: "ru", onButtonClick: fn() },
} satisfies Meta<typeof PaymentCheckFailure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
