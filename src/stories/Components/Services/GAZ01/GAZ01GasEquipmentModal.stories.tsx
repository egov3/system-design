import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { GAZ01GasEquipmentModal } from "../../../../components/Services/GAZ01/GAZ01GasEquipmentModal";

const EQUIPMENT_OPTIONS = [
  { value: "01", label: "Газовая плита" },
  {
    value: "02",
    label: "Газовый котёл (отопление и колонка газовая водонагревательная)",
  },
  { value: "03", label: "Газовый котёл (отопление)" },
  { value: "04", label: "Газовый котёл (колонка газовая водонагревательная)" },
  { value: "05", label: "Баня" },
  { value: "06", label: "Другое" },
];

const meta = {
  title: "Components/Services/GAZ01/GAZ01GasEquipmentModal",
  component: GAZ01GasEquipmentModal,
  parameters: {
    docs: { story: { inline: false, iframeHeight: 640 } },
  },
  args: {
    lang: "ru",
    equipmentOptions: EQUIPMENT_OPTIONS,
    typeOptions: [],
    values: { equipment: "", type: "", quantity: "", gasConsumption: "" },
    isAddDisabled: true,
    onChange: fn(),
    onAdd: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof GAZ01GasEquipmentModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
