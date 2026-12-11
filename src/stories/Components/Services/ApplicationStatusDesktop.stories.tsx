import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import {
  detailedStatusDocuments,
  paymentReceiptDocuments,
  statusItems,
} from "~constants/mock/ApplicationStatusExample";

import { Responses } from "../../../baseComponents/Responses";
import { ApplicationStatusDesktop } from "../../../components/Services/ApplicationStatusDesktop";

const meta = {
  title: "Components/Services/ApplicationStatusDesktop",
  component: ApplicationStatusDesktop,
  argTypes: {
    paymentReceipt: { control: false, table: { disable: true } },
    detailedStatus: { control: false, table: { disable: true } },
  },
  args: {
    accordionTitle: "Детали заявки",
    heading: "Заявка отправлена",
    items: statusItems,
    detailedStatus: (
      <Responses label="Детальный статус" documents={detailedStatusDocuments} />
    ),
    paymentReceipt: (
      <Responses
        label="Квитанция об оплате"
        documents={paymentReceiptDocuments}
      />
    ),
    isOpen: true,
    onToggle: fn(),
    reportError: {
      description: "Нашли ошибку в деталях услуги?",
      label: "Сообщить об ошибке",
      ariaLabel: "Сообщить об ошибке",
      onClick: fn(),
    },
  },
  render: (args) => {
    const [{ isOpen }, updateArgs] = useArgs();

    return (
      <ApplicationStatusDesktop
        {...args}
        isOpen={isOpen}
        onToggle={(value) => {
          args.onToggle(value);
          updateArgs({ isOpen: value });
        }}
      />
    );
  },
} satisfies Meta<typeof ApplicationStatusDesktop>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
