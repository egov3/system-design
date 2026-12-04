import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import {
  detailedStatus,
  statusItems,
} from "~constants/mock/ApplicationStatusExample";

import { ApplicationStatusMobile } from "../../../components/Services/ApplicationStatusMobile";

const meta: Meta<typeof ApplicationStatusMobile> = {
  title: "Components/Services/ApplicationStatusMobile",
  component: ApplicationStatusMobile,
  parameters: { layout: "fullscreen", docs: { story: { height: "100vh" } } },
  args: {
    accordionTitle: "Детали заявки",
    items: [
      {
        ...statusItems[0],
        copy: { label: "Скопировать номер заявки", onClick: fn() },
      },
      ...statusItems.slice(1),
    ],
    detailedStatus,
    open: true,
    setOpen: fn(),
    close: { label: "Закрыть", ariaLabel: "Закрыть страницу", onClick: fn() },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
