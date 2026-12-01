import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { PaymentCheckSuccess } from "~components";

const meta = {
  title: "Components/PaymentCheckSuccess",
  component: PaymentCheckSuccess,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { lang: "ru" },
} satisfies Meta<typeof PaymentCheckSuccess>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
