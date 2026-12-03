import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import {
  detailedStatus,
  statusItems,
} from "~constants/mock/ApplicationStatusExample";

import { ApplicationStatusDesktop } from "../../../components/Services/ApplicationStatusDesktop";

const meta: Meta<typeof ApplicationStatusDesktop> = {
  title: "Components/Services/ApplicationStatusDesktop",
  component: ApplicationStatusDesktop,
  args: {
    accordionTitle: "Детали заявки",
    heading: "Заявка отправлена",
    items: statusItems,
    detailedStatus,
    open: true,
    setOpen: fn(),
    reportError: {
      description: "Нашли ошибку в деталях услуги?",
      label: "Сообщить об ошибке",
      ariaLabel: "Сообщить об ошибке",
      onClick: fn(),
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
