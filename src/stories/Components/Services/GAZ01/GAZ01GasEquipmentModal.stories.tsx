import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import { GAZ01GasEquipmentModal } from "../../../../components/Services/GAZ01/GAZ01GasEquipmentModal";

const TYPE_OPTIONS = [
  { value: "01", label: "Двухконфорочная" },
  { value: "02", label: "Четырехконфорочная" },
];

const meta = {
  title: "Components/Services/GAZ01/GAZ01GasEquipmentModal",
  component: GAZ01GasEquipmentModal,
  parameters: {
    docs: { story: { inline: false, iframeHeight: 640 } },
  },
  args: {
    lang: "ru",
    equipmentOptions: [
      { value: "01", label: "Газовая плита" },
      { value: "02", label: "Газовый котел" },
    ],
    typeOptions: [],
    values: { equipment: "", type: "", quantity: "", gasConsumption: "" },
    isAddDisabled: true,
    onChange: fn(),
    onAdd: fn(),
    onClose: fn(),
  },
  render: (args) => {
    const [, updateArgs] = useArgs();

    return (
      <GAZ01GasEquipmentModal
        {...args}
        typeOptions={args.values.equipment ? TYPE_OPTIONS : []}
        isAddDisabled={Object.values(args.values).some((value) => !value)}
        onChange={(field, value) => {
          args.onChange(field, value);
          updateArgs({ values: { ...args.values, [field]: value } });
        }}
      />
    );
  },
} satisfies Meta<typeof GAZ01GasEquipmentModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
