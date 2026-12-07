import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import {
  detailedStatusDocuments,
  paymentReceiptDocuments,
  statusItems,
} from "~constants/mock/ApplicationStatusExample";

import { Responses } from "../../../baseComponents/Responses";
import { ApplicationStatusDetails } from "../../../components/Services/ApplicationStatusDetails";

const copyAction = { label: "Скопировать номер заявки", onClick: fn() };
const meta = {
  title: "Components/Services/ApplicationStatusDetails",
  component: ApplicationStatusDetails,
  argTypes: {
    paymentReceipt: { control: false, table: { disable: true } },
    detailedStatus: { control: false, table: { disable: true } },
  },
  args: {
    items: [{ ...statusItems[0], copy: copyAction }, ...statusItems.slice(1)],
    detailedStatus: (
      <Responses label="Детальный статус" documents={detailedStatusDocuments} />
    ),
    paymentReceipt: (
      <Responses
        label="Квитанция об оплате"
        documents={paymentReceiptDocuments}
      />
    ),
  },
} satisfies Meta<typeof ApplicationStatusDetails>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
