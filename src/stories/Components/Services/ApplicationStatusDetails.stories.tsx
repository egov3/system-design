import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import {
  detailedStatus,
  paymentReceipt,
  statusItems,
} from "~constants/mock/ApplicationStatusExample";

import { ApplicationStatusDetails } from "../../../components/Services/ApplicationStatusDetails";

const meta = {
  title: "Components/Services/ApplicationStatusDetails",
  component: ApplicationStatusDetails,
  argTypes: {
    paymentReceipt: { control: false, table: { disable: true } },
    detailedStatus: { control: false, table: { disable: true } },
  },
  args: {
    items: [
      {
        ...statusItems[0],
        copy: { label: "Скопировать номер заявки", onClick: fn() },
      },
      ...statusItems.slice(1),
    ],
    detailedStatus,
    paymentReceipt,
  },
} satisfies Meta<typeof ApplicationStatusDetails>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
