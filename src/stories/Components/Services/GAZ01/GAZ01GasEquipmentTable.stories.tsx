import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { GAZ01GasEquipmentTable } from "../../../../components/Services/GAZ01/GAZ01GasEquipmentTable";
import { CardWrapperItem } from "../../../CardWrapperItem";

const ROW = {
  id: "1",
  equipment: "Газовая плита",
  type: "4 конфорки",
  quantity: "1",
  gasConsumption: "1.2",
};

const meta = {
  title: "Components/Services/GAZ01/GAZ01GasEquipmentTable",
  component: GAZ01GasEquipmentTable,
  parameters: { layout: "centered" },
  args: {
    lang: "ru",
    rows: [ROW, { ...ROW, id: "2", type: "2 конфорки", quantity: "2" }],
    onAdd: fn(),
    onRowAction: fn(),
  },
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
    onAdd: { table: { disable: true } },
    onRowAction: { table: { disable: true } },
  },
  render: (args) => (
    <CardWrapperItem>
      <div style={{ width: 748 }}>
        <GAZ01GasEquipmentTable {...args} />
      </div>
    </CardWrapperItem>
  ),
} satisfies Meta<typeof GAZ01GasEquipmentTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = { args: { rows: [] } };
